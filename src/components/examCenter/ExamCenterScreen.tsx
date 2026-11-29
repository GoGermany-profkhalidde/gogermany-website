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
  MessageSquareQuote,
  Mic,
  PenTool,
  PlayCircle,
  Puzzle,
  Scale,
  ShieldCheck,
  Sparkles,
  Type,
} from 'lucide-react';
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
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import { ExamRunnerView } from './ExamRunnerView';
import { ExamStudentDashboard } from './ExamStudentDashboard';
import { ExamSkillDrillView } from './ExamSkillDrillView';
import { ExamRedemittelVaultView } from './ExamRedemittelVaultView';
import { ExamStrategyHubView } from './ExamStrategyHubView';
import { TelcSimulatorHub } from '../telcSimulator/TelcSimulatorHub';
import { BidiArabicText } from '../learningCenter/BidiArabicText';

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
  studentUid?: string;
  studentName?: string;
  isAdmin?: boolean;
  onOpenAdminPanel?: () => void;
  onOpenLearningCenter?: (level: ExamCenterLevel) => void;
}

const FONT_LABELS: Record<FontSizeScale, string> = {
  normal: 'Normal',
  large: 'Groß',
  xlarge: 'Sehr groß',
  xxlarge: 'Extra groß',
};

export const ExamCenterScreen: React.FC<ExamCenterScreenProps> = ({
  onBack,
  initialLevel = 'B1',
  initialProvider,
  initialTab = 'catalog',
  studentUid,
  studentName,
  isAdmin = false,
  onOpenAdminPanel,
  onOpenLearningCenter,
}) => {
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
    void fetchCustomAdminExams(isAdmin).then(setCustomExams);
  }, [isAdmin]);

  useEffect(() => {
    void loadStudentAttempts(studentUid).then(setAttempts);
  }, [studentUid]);

  useEffect(() => {
    const providerLabel = (p: ExamCenterProvider) =>
      p === 'goethe' ? 'Goethe' : p === 'oesd' ? 'ÖSD' : 'telc';

    if (activeSession) {
      const pLabel = providerLabel(activeSession.exam.provider);
      emitLiveActivity({
        kind: 'activity',
        page: `Prüfung · ${pLabel} ${activeSession.exam.level}`,
        area: 'Prüfungszentrum',
        activity: `Bearbeitet gerade eine ${activeSession.exam.level}-Prüfung (${pLabel})`,
        level: activeSession.exam.level,
        provider: activeSession.exam.provider,
      });
      return;
    }

    const p = selectedProvider !== 'all' ? selectedProvider : undefined;
    emitLiveActivity({
      kind: 'activity',
      page: p
        ? `Prüfungszentrum · ${providerLabel(p)} ${selectedLevel}`
        : `Prüfungszentrum · ${selectedLevel}`,
      area: 'Prüfungszentrum',
      activity: p
        ? `Öffnet ${providerLabel(p)}-Prüfungsvorbereitung (${selectedLevel})`
        : `Öffnet Prüfungszentrum ${selectedLevel}`,
      level: selectedLevel,
      provider: p,
    });
  }, [selectedLevel, selectedProvider, activeTab, activeSession]);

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

  const handleLaunchExamById = (examId: string, mode: ExamCenterMode) => {
    const found = getExamById(allExams, examId);
    if (found) {
      setActiveSession({ exam: found, mode });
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
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      {/* GoGermany Midnight Navy Header */}
      <header className="bg-[#0B1426] text-white border-b border-white/10">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1426] via-[#C81E1E] to-[#FBBF24]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Zurück zu GoGermany
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Font Size Selector */}
              <div className="inline-flex items-center gap-1 bg-white/10 rounded-xl p-1 border border-white/15">
                <Type className="w-4 h-4 text-amber-300 ml-1.5 mr-0.5 hidden sm:block" />
                {(['normal', 'large', 'xlarge', 'xxlarge'] as FontSizeScale[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleFontSizeChange(s)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      fontSizeScale === s
                        ? 'bg-amber-400 text-[#0B1426]'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {FONT_LABELS[s]}
                  </button>
                ))}
              </div>

              {onOpenLearningCenter && (
                <button
                  type="button"
                  data-testid="exam-open-learning-center-btn"
                  onClick={() => onOpenLearningCenter(selectedLevel)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-amber-300 transition cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Deutsch-Lernzentrum ({selectedLevel})</span>
                </button>
              )}

              {isAdmin && onOpenAdminPanel && (
                <button
                  type="button"
                  onClick={onOpenAdminPanel}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-[#0B1426] hover:bg-amber-300 text-xs font-extrabold transition cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin-Prüfungen verwalten
                </button>
              )}
            </div>
          </div>

          <div className="max-w-4xl space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
              GoGermany · Ausschließlich Goethe-Institut · telc · ÖSD · 100 % lokal im Browser
            </p>
            <h1 dir="ltr" className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Professionelles Deutsch-Prüfungszentrum A1–C2 (90+ Modelltests)
            </h1>
            <p
              dir="rtl"
              lang="ar"
              className="inline-block rounded-xl bg-white/5 border border-amber-300/20 px-4 py-2 text-base sm:text-lg font-bold text-amber-200 leading-relaxed"
            >
              <BidiArabicText text="مركز الامتحانات الألمانية الاحترافي (A1–C2) – أكثر من 90 نموذج امتحان كامل" />
            </p>
            <p dir="ltr" className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Wählen Sie zuerst Ihr Sprachniveau von A1 bis C2. Entdecken Sie ausschließlich die passenden offiziellen Prüfungsformate von Goethe-Institut, telc und ÖSD – mit über 90 kompletten Modelltests ({allExams.length} sofort startbar), gezieltem Teil-Training, Redemittel-Tresor, Anbietervergleich und 10-Punkte-Erklärungen (DE + Arabisch).
            </p>
          </div>

          {/* Main View Switcher */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="exam-tab-catalog"
              onClick={() => setActiveTab('catalog')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'catalog'
                  ? 'bg-white text-[#0B1426]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Prüfungen A1–C2 ({allExams.length} Modelltests)
            </button>
            <button
              type="button"
              data-testid="exam-tab-telc-sim"
              onClick={() => setActiveTab('telc-sim')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'telc-sim'
                  ? 'bg-amber-400 text-[#0B1426]'
                  : 'bg-[#C81E1E] text-white hover:bg-red-700'
              }`}
            >
              <Award className="w-4 h-4" />
              telc Prüfungstraining (B1 &amp; B2)
            </button>
            <button
              type="button"
              data-testid="exam-tab-drill"
              onClick={() => setActiveTab('drill')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'drill'
                  ? 'bg-white text-[#0B1426]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <Layers className="w-4 h-4" />
              Gezieltes Teil-Training
            </button>
            <button
              type="button"
              data-testid="exam-tab-redemittel"
              onClick={() => setActiveTab('redemittel')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'redemittel'
                  ? 'bg-white text-[#0B1426]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <MessageSquareQuote className="w-4 h-4" />
              Redemittel &amp; Mustertexte
            </button>
            <button
              type="button"
              data-testid="exam-tab-strategy"
              onClick={() => setActiveTab('strategy')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'strategy'
                  ? 'bg-white text-[#0B1426]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <Scale className="w-4 h-4" />
              Strategie &amp; Vergleich
            </button>
            <button
              type="button"
              data-testid="exam-tab-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'bg-white text-[#0B1426]'
                  : 'bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Dashboard ({attempts.length})
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {activeTab === 'telc-sim' ? (
          <TelcSimulatorHub
            isAdmin={isAdmin}
            initialLevel={selectedLevel === 'B1' || selectedLevel === 'B2' ? selectedLevel : undefined}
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
            {/* STEP 1: LEVEL-FIRST NAVIGATION (A1 | A2 | B1 | B2 | C1 | C2) */}
            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                    Schritt 1 · Sprachniveau wählen
                  </p>
                  <h2 className="text-xl font-extrabold text-[#0B1426] mt-0.5">
                    A1 | A2 | B1 | B2 | C1 | C2
                  </h2>
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  Nur passende Goethe-, telc- & ÖSD-Formate für Niveau {selectedLevel}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {EXAM_CENTER_LEVELS.map((lvl) => {
                  const active = selectedLevel === lvl;
                  const formatCount = getFormatsForLevel(lvl).length;
                  const testCount = allExams.filter((ex) => ex.level === lvl).length;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      data-testid={`exam-level-btn-${lvl}`}
                      onClick={() => setSelectedLevel(lvl)}
                      className={`py-3.5 px-2.5 rounded-xl border-2 text-center transition cursor-pointer ${
                        active
                          ? 'bg-[#0B1426] text-white border-[#0B1426] shadow-sm'
                          : 'bg-white text-[#0B1426] border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="block text-xl font-extrabold">{lvl}</span>
                      <span
                        className={`block text-[11px] font-bold mt-0.5 tabular-nums ${
                          active ? 'text-amber-300' : 'text-slate-600'
                        }`}
                      >
                        {testCount} Tests · {formatCount} Formate
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* STEP 2: PROVIDER FILTER (Exclusively Goethe-Institut, telc, ÖSD) */}
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Schritt 2 · Prüfungsanbieter filtern (Goethe · telc · ÖSD):
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProvider('all')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      selectedProvider === 'all'
                        ? 'bg-[#0B1426] text-white border-[#0B1426]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Alle 3 Anbieter ({getFormatsForLevel(selectedLevel).length})
                  </button>
                  {(['goethe', 'telc', 'oesd'] as ExamCenterProvider[]).map((prov) => {
                    const meta = PROVIDER_META[prov];
                    const active = selectedProvider === prov;
                    return (
                      <button
                        key={prov}
                        type="button"
                        onClick={() => setSelectedProvider(prov)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          active
                            ? 'bg-[#0B1426] text-white border-[#0B1426]'
                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: meta.accentHex }}
                        />
                        {meta.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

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
                  Für {selectedLevel} + {selectedProvider.toUpperCase()} zeigen wir alle verfügbaren Komplett-Simulationen. Wähle „Alle 3 Anbieter“ oder nutze die Format-Karten unten.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {displayedFullSimulations.map((sim) => {
                  const meta = PROVIDER_META[sim.provider];
                  const isHighlighted = sim.level === selectedLevel;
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
                          ? 'border-2 border-[#0B1426] shadow-md'
                          : 'border border-slate-200 shadow-xs'
                      }`}
                    >
                      <div>
                        <div
                          className="h-1.5 w-full"
                          style={{ backgroundColor: meta.accentHex }}
                        />
                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-extrabold px-2.5 py-1 rounded-md border ${meta.badgeBg} ${meta.badgeText} ${meta.borderClass}`}
                            >
                              {meta.shortName} · {sim.level}
                            </span>
                            <span className="text-xs font-bold text-slate-600 tabular-nums">
                              {sim.estimatedMinutes} Min. · {sim.sections.length} Teile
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
                              <p className="text-[11px] font-bold text-emerald-800 mt-2">
                                Schreibfokus: {writingFocus}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="px-5 pb-5 space-y-3">
                        <button
                          type="button"
                          data-testid={`flagship-start-exam-${sim.id}`}
                          onClick={() =>
                            setActiveSession({ exam: sim, mode: 'exam' })
                          }
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#0B1426] text-white hover:bg-slate-800 transition cursor-pointer whitespace-nowrap"
                        >
                          <Clock className="w-3.5 h-3.5 text-amber-300" />
                          Komplette Prüfungssimulation starten
                        </button>

                        <div className="pt-2 border-t border-slate-100 space-y-1.5">
                          <p className="text-[11px] font-bold text-slate-500">
                            Einzeltraining ohne Zeitdruck:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {skillChips
                              .filter((chip) =>
                                sim.sections.some((s) => s.skill === chip.skill)
                              )
                              .map((chip) => (
                                <button
                                  key={chip.skill}
                                  type="button"
                                  data-testid={`flagship-drill-${sim.id}-${chip.skill}`}
                                  onClick={() =>
                                    setActiveSession({
                                      exam: sim,
                                      mode: 'training',
                                      initialSkill: chip.skill,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-50 border border-slate-200 text-slate-800 hover:bg-emerald-50 hover:border-emerald-400 hover:text-emerald-950 transition cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  {chip.icon}
                                  {chip.label}
                                </button>
                              ))}
                          </div>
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
                          <div className="space-y-1.5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Prüfungsteile ({fmt.sections.length}):
                            </p>
                            {fmt.sections.map((s) => (
                              <div
                                key={s.skill}
                                className="flex items-center justify-between text-xs text-slate-700 py-1 border-b border-slate-100 last:border-0"
                              >
                                <span className="font-semibold">{s.labelDe}</span>
                                <span className="text-slate-500">
                                  {s.durationMinutes} Min. · {s.maxPoints} Pkt.
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Launchable Model Exams for this Format */}
                        <div className="pt-3 border-t border-slate-200 space-y-2.5">
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                            {formatExams.length === 1
                              ? '1 Modelltest verfügbar:'
                              : `${formatExams.length} Modelltests verfügbar:`}
                          </p>
                          {formatExams.map((ex) => {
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
                            const availableModules = moduleButtons.filter((m) =>
                              ex.sections.some((sec) => sec.skill === m.skill)
                            );
                            return (
                              <div
                                key={ex.id}
                                data-testid={`format-exam-card-${ex.id}`}
                                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2">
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
                                    onClick={() => setActiveSession({ exam: ex, mode: 'exam' })}
                                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-[#0B1426] text-white hover:bg-slate-800 transition cursor-pointer"
                                  >
                                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                                    Prüfungsmodus
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setActiveSession({ exam: ex, mode: 'training' })}
                                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-emerald-700 text-white hover:bg-emerald-800 transition cursor-pointer"
                                  >
                                    <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                    Trainingsmodus
                                  </button>
                                </div>

                                {availableModules.length > 0 && (
                                  <div className="pt-1.5 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                                    {availableModules.map((mod) => (
                                      <button
                                        key={mod.skill}
                                        type="button"
                                        data-testid={`module-train-${ex.id}-${mod.skill}`}
                                        onClick={() =>
                                          setActiveSession({
                                            exam: ex,
                                            mode: 'training',
                                            initialSkill: mod.skill,
                                          })
                                        }
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-400 hover:text-emerald-950 transition cursor-pointer whitespace-nowrap"
                                      >
                                        {mod.icon}
                                        <span>{mod.label}</span>
                                      </button>
                                    ))}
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
                <div className="w-11 h-11 rounded-xl bg-[#0B1426] text-amber-300 flex items-center justify-center shrink-0">
                  <PlayCircle className="w-6 h-6" />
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
