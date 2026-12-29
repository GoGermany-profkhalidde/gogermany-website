import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  Clock,
  GraduationCap,
  Headphones,
  Layers,
  Lock,
  MessageSquareQuote,
  Mic,
  PenTool,
  Puzzle,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import type { TelcArchivePartId } from '../../types/telcArchive';
import type { TelcHubTab } from '../../types/telcSimulator';
import { BrandLogo } from '../BrandLogo';
import type {
  ExamCenterAttemptRecord,
  ExamCenterLevel,
  ExamCenterMode,
  ExamCenterModelExam,
  ExamCenterProvider,
  ExamCenterSkill,
  FontSizeScale,
  SavedExamQuestionBookmark,
} from '../../types/examCenter';
import {
  EXAM_CENTER_LEVELS,
  getFormatById,
  getFormatsForLevel,
  PROVIDER_META,
} from '../../data/examCenter/formatsCatalog';
import {
  ALL_FULL_SIMULATIONS,
  getAllExamCenterExams,
  getExamById,
  getExamsForLevelAndProvider,
} from '../../data/examCenter/examsLibrary';
import {
  fetchCustomAdminExams,
  loadFontSizeScale,
  loadSavedQuestionBookmarks,
  loadStudentAttempts,
  saveFontSizeScale,
  saveStudentAttempt,
  toggleQuestionBookmark,
} from '../../utils/examCenterStorage';
import { ExamRunnerView } from './ExamRunnerView';
import { ExamStudentDashboard } from './ExamStudentDashboard';
import { ExamSkillDrillView } from './ExamSkillDrillView';
import { ExamRedemittelVaultView } from './ExamRedemittelVaultView';
import { ExamStrategyHubView } from './ExamStrategyHubView';
import { TelcSimulatorHub } from '../telcSimulator/TelcSimulatorHub';
import { OesdB2ModelTestsSection } from '../oesdB2/OesdB2ModelTestsSection';
import {
  filterSkillItemsForProvider,
  getOesdB2LesenHint,
} from '../../utils/examProviderModuleRules';

export type ExamCenterTabId =
  | 'catalog'
  | 'telc-sim'
  | 'drill'
  | 'redemittel'
  | 'strategy'
  | 'dashboard';

interface ExamCenterScreenProps {
  onBack: () => void;
  initialLevel?: ExamCenterLevel;
  initialProvider?: ExamCenterProvider;
  initialTab?: ExamCenterTabId;
  initialTelcHubTab?: TelcHubTab;
  initialTelcArchivePart?: TelcArchivePartId;
  studentUid?: string;
  studentName?: string;
  isAdmin?: boolean;
  hasFullAccess?: boolean;
  onRequestUnlock?: (areaLabel?: string) => void;
  onOpenAdminPanel?: () => void;
  onOpenLearningCenter?: (level: ExamCenterLevel) => void;
}

export const ExamCenterScreen: React.FC<ExamCenterScreenProps> = ({
  onBack,
  initialLevel = 'B1',
  initialProvider,
  initialTab = 'catalog',
  initialTelcHubTab = 'archive',
  initialTelcArchivePart = 'lesen-1',
  studentUid,
  studentName,
  isAdmin = false,
  hasFullAccess = true,
  onRequestUnlock,
  onOpenAdminPanel,
  onOpenLearningCenter,
}) => {
  const effectiveFullAccess = isAdmin || hasFullAccess;
  const [activeTab, setActiveTab] = useState<ExamCenterTabId>(initialTab);
  const [selectedLevel, setSelectedLevel] = useState<ExamCenterLevel>(initialLevel);
  const [selectedProvider, setSelectedProvider] = useState<ExamCenterProvider | 'all'>(
    initialProvider || 'all'
  );
  const [fontSizeScale, setFontSizeScale] = useState<FontSizeScale>(() => loadFontSizeScale());
  const [customExams, setCustomExams] = useState<ExamCenterModelExam[]>([]);
  const [attempts, setAttempts] = useState<ExamCenterAttemptRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<SavedExamQuestionBookmark[]>(() =>
    loadSavedQuestionBookmarks()
  );
  const [fullSimScope, setFullSimScope] = useState<'level' | 'all'>('level');

  // Active exam runner session
  const [activeSession, setActiveSession] = useState<{
    exam: ExamCenterModelExam;
    mode: ExamCenterMode;
    initialSkill?: ExamCenterSkill;
  } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSelectedLevel(initialLevel);
  }, [initialLevel]);

  useEffect(() => {
    if (initialProvider) {
      setSelectedProvider(initialProvider);
    }
  }, [initialProvider]);

  useEffect(() => {
    void fetchCustomAdminExams(isAdmin).then(setCustomExams);
  }, [isAdmin]);

  useEffect(() => {
    void loadStudentAttempts(studentUid).then(setAttempts);
  }, [studentUid]);

  const handleFontSizeChange = (scale: FontSizeScale) => {
    setFontSizeScale(scale);
    saveFontSizeScale(scale);
  };

  const allExams = useMemo(
    () => getAllExamCenterExams(customExams, false),
    [customExams]
  );

  const matchingFormats = useMemo(
    () => getFormatsForLevel(selectedLevel, selectedProvider),
    [selectedLevel, selectedProvider]
  );

  const matchingExams = useMemo(
    () => getExamsForLevelAndProvider(allExams, selectedLevel, selectedProvider),
    [allExams, selectedLevel, selectedProvider]
  );

  const levelFullSimulations = useMemo(
    () =>
      ALL_FULL_SIMULATIONS.filter((sim) => {
        const matchesLevel = sim.level === selectedLevel;
        const matchesProvider =
          selectedProvider === 'all' || sim.provider === selectedProvider;
        return matchesLevel && matchesProvider;
      }),
    [selectedLevel, selectedProvider]
  );

  const displayedFullSimulations = useMemo(() => {
    if (fullSimScope === 'all') {
      return selectedProvider === 'all'
        ? ALL_FULL_SIMULATIONS
        : ALL_FULL_SIMULATIONS.filter((sim) => sim.provider === selectedProvider);
    }
    return levelFullSimulations.length > 0 ? levelFullSimulations : ALL_FULL_SIMULATIONS;
  }, [fullSimScope, levelFullSimulations, selectedProvider]);

  const handleAttemptSaved = (attempt: ExamCenterAttemptRecord) => {
    void saveStudentAttempt(attempt).then(setAttempts);
  };

  const handleToggleBookmark = (bm: SavedExamQuestionBookmark) => {
    setBookmarks(toggleQuestionBookmark(bm));
  };

  const startExamSession = (
    exam: ExamCenterModelExam,
    mode: ExamCenterMode,
    initialSkill?: ExamCenterSkill,
    isFirstPreviewItem = false
  ) => {
    const allowedPreview =
      isFirstPreviewItem && mode === 'training' && initialSkill === 'lesen';
    if (!effectiveFullAccess && !allowedPreview) {
      onRequestUnlock?.(
        `${exam.provider.toUpperCase()} ${exam.level} · ${exam.title}`
      );
      return;
    }
    emitLiveActivity({
      kind: 'activity',
      page: `Prüfungszentrum · ${exam.title}`,
      area: 'Prüfungszentrum',
      activity: `Startet ${exam.provider.toUpperCase()} ${exam.level}: ${exam.title}`,
      level: exam.level,
      provider: exam.provider,
    });
    setActiveSession({ exam, mode, initialSkill });
  };

  const handleLaunchExamById = (examId: string, mode: ExamCenterMode) => {
    const found = getExamById(allExams, examId);
    if (found) {
      startExamSession(found, mode, undefined, false);
    }
  };

  // Render full realistic exam simulator / training runner when an exam is launched
  if (activeSession) {
    const fmt = getFormatById(activeSession.exam.formatId) || matchingFormats[0];
    if (fmt) {
      return (
        <ExamRunnerView
          exam={activeSession.exam}
          format={fmt}
          mode={activeSession.mode}
          initialSkill={activeSession.initialSkill}
          fontSizeScale={fontSizeScale}
          onFontSizeChange={handleFontSizeChange}
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          studentUid={studentUid}
          studentName={studentName}
          onAttemptSaved={handleAttemptSaved}
          onBack={() => setActiveSession(null)}
        />
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-12">
      {/* Original Midnight-Navy GoGermany Exam Center Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-bold text-white transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Startseite</span>
            </button>
            <div className="hidden sm:block shrink-0">
              <BrandLogo variant="dark" size="sm" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-white truncate">
                GoGermany Prüfungszentrum (A1–C2)
              </h1>
              <p className="text-[11px] text-slate-300 truncate hidden md:block">
                Goethe-Institut · telc · ÖSD — Originalnahe Modelltests &amp; Trainingsmodus
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenLearningCenter && (
              <button
                type="button"
                onClick={() => onOpenLearningCenter(selectedLevel)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 text-xs font-bold text-slate-100 transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>Lernzentrum {selectedLevel}</span>
              </button>
            )}
            {isAdmin && onOpenAdminPanel && (
              <button
                type="button"
                onClick={onOpenAdminPanel}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBBF24] text-[#0B1426] hover:bg-amber-300 text-xs font-extrabold transition cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Dozenten-Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Top Navigation Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'telc-sim' as const, label: 'telc Prüfungstraining (B1 & B2)', icon: Award },
            { id: 'catalog' as const, label: 'Modelltests A1–C2', icon: GraduationCap },
            { id: 'drill' as const, label: 'Teil-Training', icon: Layers },
            { id: 'redemittel' as const, label: 'Redemittel-Tresor', icon: MessageSquareQuote },
            { id: 'strategy' as const, label: 'Prüfungsstrategie', icon: Scale },
            { id: 'dashboard' as const, label: `Mein Verlauf (${attempts.length})`, icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const tabLocked = !effectiveFullAccess && tab.id !== 'catalog';
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`exam-tab-${tab.id}`}
                onClick={() => {
                  if (tabLocked) {
                    onRequestUnlock?.(`Prüfungszentrum · ${tab.label}`);
                    return;
                  }
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#0B1426] text-white shadow-2xs'
                    : tabLocked
                      ? 'bg-slate-100/80 text-slate-500 hover:bg-slate-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tabLocked ? (
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                ) : (
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FBBF24]' : 'text-[#C81E1E]'}`} />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 space-y-6">
        {activeTab === 'telc-sim' ? (
          <TelcSimulatorHub
            isAdmin={isAdmin}
            initialLevel={selectedLevel === 'B1' || selectedLevel === 'B2' ? selectedLevel : undefined}
            initialHubTab={initialTelcHubTab}
            initialArchivePart={initialTelcArchivePart}
          />
        ) : activeTab === 'dashboard' ? (
          <ExamStudentDashboard
            attempts={attempts}
            bookmarks={bookmarks}
            onRemoveBookmark={handleToggleBookmark}
            onLaunchExamById={handleLaunchExamById}
            selectedLevel={selectedLevel}
            selectedProvider={selectedProvider}
          />
        ) : activeTab === 'drill' ? (
          <ExamSkillDrillView
            allExams={allExams}
            selectedLevel={selectedLevel}
            selectedProvider={selectedProvider}
            fontSizeScale={fontSizeScale}
            onSelectLevel={setSelectedLevel}
            onSelectProvider={setSelectedProvider}
          />
        ) : activeTab === 'redemittel' ? (
          <ExamRedemittelVaultView
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
          />
        ) : activeTab === 'strategy' ? (
          <ExamStrategyHubView
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
          />
        ) : (
          <>
            {/* COMPACT LEVEL & PROVIDER BAR */}
            <section className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-3">
              <div className="grid grid-cols-6 gap-1.5">
                {EXAM_CENTER_LEVELS.map((lvl) => {
                  const active = selectedLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      data-testid={`exam-level-btn-${lvl}`}
                      onClick={() => setSelectedLevel(lvl)}
                      className={`min-h-[44px] rounded-xl border text-center transition cursor-pointer font-extrabold text-sm ${
                        active
                          ? 'bg-[#0F1B33] text-white border-[#0F1B33]'
                          : 'bg-slate-50 text-[#0F1B33] border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedProvider('all')}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    selectedProvider === 'all'
                      ? 'bg-[#0F1B33] text-white border-[#0F1B33]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Alle
                </button>
                {(['telc', 'goethe', 'oesd'] as ExamCenterProvider[]).map((prov) => {
                  const meta = PROVIDER_META[prov];
                  const active = selectedProvider === prov;
                  return (
                    <button
                      key={prov}
                      type="button"
                      data-testid={`exam-provider-btn-${prov}`}
                      onClick={() => setSelectedProvider(prov)}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                        active
                          ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                          : 'bg-white text-[#0F1B33] border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {meta.shortName}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ÖSD B2 MODELLTESTS (TEST 1, TEST 2, TEST 3) */}
            {selectedLevel === 'B2' &&
              (selectedProvider === 'oesd' || selectedProvider === 'all') && (
                <OesdB2ModelTestsSection />
              )}

            {/* COMPLETE 5-SECTION MODEL SIMULATIONS (A1-C2) */}
            <section
              data-testid="flagship-simulations-section"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                    Sofort startbar · Alle 5 Prüfungsteile · A1 bis C2
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0B1426] mt-0.5">
                    {ALL_FULL_SIMULATIONS.length} Komplette Modellprüfungen (telc · Goethe · ÖSD)
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Starte direkt eine realistische Komplett-Simulation mit Countdown-Timer oder übe gezielt einzelne Prüfungsteile (Lesen, Sprachbausteine, Hören, Schreiben &amp; Sprechen).
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
                  <button
                    type="button"
                    data-testid="full-sims-scope-level"
                    onClick={() => setFullSimScope('level')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                      fullSimScope === 'level'
                        ? 'bg-[#0B1426] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Niveau {selectedLevel} ({levelFullSimulations.length})
                  </button>
                  <button
                    type="button"
                    data-testid="full-sims-scope-all"
                    onClick={() => setFullSimScope('all')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                      fullSimScope === 'all'
                        ? 'bg-[#0B1426] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Alle A1–C2 ({ALL_FULL_SIMULATIONS.length})
                  </button>
                </div>
              </div>

              {fullSimScope === 'level' && levelFullSimulations.length === 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
                  Für {selectedLevel} + {selectedProvider.toUpperCase()} zeigen wir alle verfügbaren Komplett-Simulationen. Wähle „Alle“ oder nutze die Format-Karten unten.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayedFullSimulations.map((sim, simIdx) => {
                  const meta = PROVIDER_META[sim.provider];
                  const isHighlighted = sim.level === selectedLevel;
                  const isFirstSim = simIdx === 0;
                  const writingFocus = sim.sections
                    .find((s) => s.skill === 'schreiben')
                    ?.writingTasks?.[0]?.partLabel;
                  const skillChips: {
                    skill: ExamCenterSkill;
                    label: string;
                    icon: React.ReactNode;
                  }[] = [
                    { skill: 'lesen', label: 'Lesen', icon: <BookOpen className="w-3 h-3" /> },
                    {
                      skill: 'sprachbausteine',
                      label: 'Sprachbausteine',
                      icon: <Puzzle className="w-3 h-3" />,
                    },
                    { skill: 'hoeren', label: 'Hören', icon: <Headphones className="w-3 h-3" /> },
                    { skill: 'schreiben', label: 'Schreiben', icon: <PenTool className="w-3 h-3" /> },
                    { skill: 'sprechen', label: 'Sprechen', icon: <Mic className="w-3 h-3" /> },
                  ];

                  return (
                    <article
                      key={sim.id}
                      data-testid={`flagship-sim-${sim.id}`}
                      className={`bg-white rounded-2xl overflow-hidden flex flex-col justify-between transition ${
                        isHighlighted
                          ? 'border-2 border-[#0B1426] shadow-sm'
                          : 'border border-slate-200 shadow-2xs'
                      }`}
                    >
                      <div>
                        <div
                          className="h-1.5 w-full"
                          style={{ backgroundColor: meta.accentHex }}
                        />
                        <div className="p-4 sm:p-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span
                              className={`text-xs font-extrabold px-2.5 py-0.5 rounded-md border ${meta.badgeBg} ${meta.badgeText} ${meta.borderClass}`}
                            >
                              {meta.shortName} · {sim.level}
                            </span>
                            <span className="text-xs font-bold text-slate-500 tabular-nums">
                              {sim.estimatedMinutes} Min.
                            </span>
                          </div>

                          <div>
                            <h3 className="text-base font-extrabold text-[#0B1426] leading-snug">
                              {sim.title}
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                              {sim.theme}
                            </p>
                            {writingFocus && (
                              <p className="text-[11px] font-bold text-emerald-800 mt-1.5">
                                Schreibfokus: {writingFocus}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-3">
                        <button
                          type="button"
                          data-testid={`flagship-start-exam-${sim.id}`}
                          onClick={() => startExamSession(sim, 'exam', undefined, false)}
                          className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                            effectiveFullAccess
                              ? 'bg-[#0B1426] text-white hover:bg-[#162647]'
                              : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          {effectiveFullAccess ? (
                            <Clock className="w-4 h-4 text-[#FBBF24]" />
                          ) : (
                            <Lock className="w-4 h-4 text-amber-600" />
                          )}
                          {effectiveFullAccess ? 'Prüfung starten' : 'Komplett-Prüfung freischalten'}
                        </button>

                        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                          {filterSkillItemsForProvider(sim.provider, skillChips)
                            .filter((chip) =>
                              sim.sections.some((s) => s.skill === chip.skill)
                            )
                            .map((chip) => {
                              const chipUnlocked =
                                effectiveFullAccess ||
                                (isFirstSim && chip.skill === 'lesen');
                              return (
                                <button
                                  key={chip.skill}
                                  type="button"
                                  data-testid={`flagship-drill-${sim.id}-${chip.skill}`}
                                  onClick={() =>
                                    startExamSession(
                                      sim,
                                      'training',
                                      chip.skill,
                                      isFirstSim
                                    )
                                  }
                                  className={`min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer whitespace-nowrap shrink-0 ${
                                    chipUnlocked
                                      ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-[#0B1426]'
                                      : 'bg-slate-50/70 border-slate-200 text-slate-500 hover:border-amber-400'
                                  }`}
                                >
                                  {chipUnlocked ? (
                                    chip.icon
                                  ) : (
                                    <Lock className="w-3 h-3 text-amber-600" />
                                  )}
                                  {chip.label}
                                  {!effectiveFullAccess && isFirstSim && chip.skill === 'lesen' && (
                                    <span className="ml-0.5 text-[10px] font-extrabold text-emerald-700">
                                      · Gratis
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* OFFICIAL FORMATS OVERVIEW FOR SELECTED LEVEL */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0B1426]">
                    Verfügbare Prüfungsformate für Niveau {selectedLevel}
                  </h2>
                  <p className="text-sm text-slate-600">
                    Jeder Anbieter besitzt seine eigene authentische Prüfungsstruktur, Punkteverteilung und Bestehensregel.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {matchingFormats.map((fmt) => {
                  const meta = PROVIDER_META[fmt.provider];
                  const formatExams = matchingExams.filter((e) => e.formatId === fmt.id);

                  return (
                    <div
                      key={fmt.id}
                      className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col"
                    >
                      <div
                        className="h-1.5 w-full"
                        style={{ backgroundColor: meta.accentHex }}
                      />
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-extrabold px-2.5 py-1 rounded-md border ${meta.badgeBg} ${meta.badgeText} ${meta.borderClass}`}
                            >
                              {meta.shortName} · {fmt.categoryTag}
                            </span>
                            <span className="text-xs font-semibold text-slate-500">
                              {fmt.totalDurationMinutes} Min. · {fmt.totalMaxPoints} Pkt.
                            </span>
                          </div>

                          <div>
                            <h3 className="text-lg font-extrabold text-[#0B1426] leading-snug">
                              {fmt.officialName}
                            </h3>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {fmt.officialNoteDe}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-1">
                            <p className="font-bold text-[#0B1426]">Bestehensregel:</p>
                            <p>{fmt.passingSummaryDe}</p>
                          </div>

                          {/* Sections breakdown */}
                          {(() => {
                            const visibleFormatSections = filterSkillItemsForProvider(
                              fmt.provider,
                              fmt.sections
                            );
                            return (
                              <div className="space-y-1.5">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                  Prüfungsteile ({visibleFormatSections.length}):
                                </p>
                                {visibleFormatSections.map((s) => {
                                  const lesenHint = getOesdB2LesenHint(
                                    fmt.provider,
                                    fmt.primaryLevel,
                                    s.skill
                                  );
                                  return (
                                    <div
                                      key={s.skill}
                                      className="py-1.5 border-b border-slate-100 last:border-0 space-y-1"
                                    >
                                      <div className="flex items-center justify-between text-xs text-slate-700">
                                        <span className="font-semibold">{s.labelDe}</span>
                                        <span className="text-slate-500">
                                          {s.durationMinutes} Min. · {s.maxPoints} Pkt.
                                        </span>
                                      </div>
                                      {lesenHint && (
                                        <p
                                          data-testid="format-oesd-b2-lesen-note"
                                          className="rounded-lg border border-amber-200 bg-amber-50/90 px-2.5 py-1.5 text-[11px] font-semibold leading-relaxed text-[#78350F]"
                                        >
                                          {lesenHint}
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })()}
                        </div>

                        {/* Launchable Model Exams for this Format */}
                        <div className="pt-3 border-t border-slate-200 space-y-2.5">
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                            {formatExams.length === 1
                              ? '1 Modelltest verfügbar:'
                              : `${formatExams.length} Modelltests verfügbar:`}
                          </p>
                          {formatExams.map((ex, exIdx) => {
                            const isFirstFormatExam = exIdx === 0;
                            const moduleButtons: {
                              skill: ExamCenterSkill;
                              label: string;
                              icon: React.ReactNode;
                            }[] = [
                              { skill: 'lesen', label: 'Nur Lesen', icon: <BookOpen className="w-3 h-3" /> },
                              { skill: 'sprachbausteine', label: 'Sprachbausteine', icon: <Puzzle className="w-3 h-3" /> },
                              { skill: 'hoeren', label: 'Nur Hören', icon: <Headphones className="w-3 h-3" /> },
                              { skill: 'schreiben', label: 'Nur Schreiben', icon: <PenTool className="w-3 h-3" /> },
                              { skill: 'sprechen', label: 'Nur Sprechen', icon: <Mic className="w-3 h-3" /> },
                            ];
                            const availableModules = filterSkillItemsForProvider(
                              ex.provider,
                              moduleButtons
                            ).filter((m) =>
                              ex.sections.some((sec) => sec.skill === m.skill)
                            );
                            return (
                              <div
                                key={ex.id}
                                data-testid={`format-exam-card-${ex.id}`}
                                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <p className="font-bold text-sm text-[#0B1426]">{ex.title}</p>
                                    {ex.isCustomAdminExam && (
                                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                                        Prof. Khalid
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600 mt-0.5">
                                    Thema: {ex.theme} · {ex.difficulty}
                                  </p>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                  <button
                                    type="button"
                                    onClick={() => startExamSession(ex, 'exam', undefined, false)}
                                    className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                      effectiveFullAccess
                                        ? 'bg-[#0B1426] text-white hover:bg-[#162647]'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                                    }`}
                                  >
                                    {effectiveFullAccess ? (
                                      <Clock className="w-3.5 h-3.5 text-[#FBBF24]" />
                                    ) : (
                                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                                    )}
                                    Prüfungsmodus
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      startExamSession(
                                        ex,
                                        'training',
                                        isFirstFormatExam && !effectiveFullAccess ? 'lesen' : undefined,
                                        isFirstFormatExam
                                      )
                                    }
                                    className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                      effectiveFullAccess || isFirstFormatExam
                                        ? 'bg-[#C81E1E] text-white hover:bg-[#A81818]'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                                    }`}
                                  >
                                    {effectiveFullAccess || isFirstFormatExam ? (
                                      <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                    ) : (
                                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                                    )}
                                    {effectiveFullAccess
                                      ? 'Trainingsmodus'
                                      : isFirstFormatExam
                                        ? 'Gratis testen'
                                        : 'Gesperrt'}
                                  </button>
                                </div>

                                {availableModules.length > 0 && (
                                  <div className="pt-1.5 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                                    {availableModules.map((mod) => {
                                      const modUnlocked =
                                        effectiveFullAccess ||
                                        (isFirstFormatExam && mod.skill === 'lesen');
                                      return (
                                        <button
                                          key={mod.skill}
                                          type="button"
                                          data-testid={`module-train-${ex.id}-${mod.skill}`}
                                          onClick={() =>
                                            startExamSession(
                                              ex,
                                              'training',
                                              mod.skill,
                                              isFirstFormatExam
                                            )
                                          }
                                          className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer whitespace-nowrap ${
                                            modUnlocked
                                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-[#0B1426]'
                                              : 'bg-slate-100/70 border-slate-200 text-slate-500 hover:border-amber-400'
                                          }`}
                                        >
                                          {modUnlocked ? (
                                            mod.icon
                                          ) : (
                                            <Lock className="w-3 h-3 text-amber-600" />
                                          )}
                                          <span>{mod.label}</span>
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
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Two-Mode Explanation Banner */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0F1B33] text-[#FBBF24] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#0B1426]">
                    Modus A · Realistische Prüfungssimulation
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Mit offiziellem Countdown-Timer, strikten Hör-Wiederholungsregeln (1×/2×), ohne Lösungen oder Erklärungen während des Tests – danach vollständige Auswertung nach Goethe-, telc- oder ÖSD-Bestehensregel.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[#0B1426]">
                    Modus B · Intelligenter Trainingsmodus
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Sofortige Rückmeldung nach jeder Aufgabe, 10-Punkte-Erklärungen auf Deutsch &amp; Arabisch, automatische grüne Textbelege, „Falsche Antworten wiederholen“ und klares de-DE-Audio – 100 % lokal im Browser ohne externen Server-Dienst.
                  </p>
                </div>
              </div>
            </section>

            {/* Legal/Authenticity Notice */}
            <footer className="text-xs text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                GoGermany Trainingsmaterialien: Alle Modellprüfungen sind eigenständige, originalnah strukturierte Übungsprüfungen für Goethe-Institut, telc und ÖSD (A1–C2) ohne Verletzung von Urheberrechten Dritter.
              </span>
            </footer>
          </>
        )}
      </main>
    </div>
  );
};
