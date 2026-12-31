import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FileCheck2,
  Headphones,
  Lock,
  MessageCircle,
  PenLine,
  Puzzle,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getTelcJuniorExamsByLevel } from '../../data/telcLevels/telcLevelsCatalog';
import type {
  TelcJuniorExam,
  TelcJuniorLevel,
  TelcLevelProgressMap,
  TelcLevelTabId,
} from '../../types/telcLevels';
import {
  assignUniqueExerciseImages,
  computeExerciseLibraryStats,
  extractUniqueTopics,
  getExerciseImage,
  getExerciseProgressStatus,
  type ExerciseStatusFilter,
} from '../../utils/exerciseImageLogic';
import {
  isTelcJuniorExamUnlocked,
  TELC_LEVEL_FORMAT_META,
} from '../../utils/telcLevelEngine';
import { ExerciseFilterStatsBar } from '../shared/ExerciseFilterStatsBar';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';
import { TelcA2OfficialWorkspace } from '../telcA2Official/TelcA2OfficialWorkspace';

export interface TelcLevelUnifiedWorkspaceProps {
  level: TelcJuniorLevel;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  progressMap: TelcLevelProgressMap;
  onOpenExam: (exam: TelcJuniorExam, initialTab: TelcLevelTabId) => void;
  onRequestUnlock: (areaLabel?: string) => void;
  onOpenFullExamCenter?: () => void;
}

export function TelcLevelUnifiedWorkspace({
  level,
  hasFullAccess,
  isAdmin = false,
  progressMap,
  onOpenExam,
  onRequestUnlock,
  onOpenFullExamCenter,
}: TelcLevelUnifiedWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<TelcLevelTabId>('komplett');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ExerciseStatusFilter>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const exams = getTelcJuniorExamsByLevel(level);
  const meta = TELC_LEVEL_FORMAT_META[level];

  useEffect(() => {
    setSearchQuery('');
    setStatusFilter('all');
    setSelectedTopic('all');
  }, [level]);

  const tabs: {
    id: TelcLevelTabId;
    label: string;
    detail: string;
    Icon: typeof BookOpen;
  }[] = [
    {
      id: 'komplett',
      label: 'Komplette Modellprüfungen',
      detail: `${exams.length} Prüfungen`,
      Icon: FileCheck2,
    },
    ...(level === 'B1'
      ? [
          { id: 'lesen' as const, label: 'Leseverstehen', detail: 'T1–T3 · 75 Pkt.', Icon: BookOpen },
          { id: 'sprachbausteine' as const, label: 'Sprachbausteine', detail: 'T1–T2 · 30 Pkt.', Icon: Puzzle },
          { id: 'hoeren' as const, label: 'Hörverstehen', detail: 'T1–T3 · 75 Pkt.', Icon: Headphones },
          { id: 'schreiben' as const, label: 'Schreiben', detail: 'E-Mail · 45 Pkt.', Icon: PenLine },
          { id: 'sprechen' as const, label: 'Sprechen', detail: 'T1–T3 · 75 Pkt.', Icon: MessageCircle },
        ]
      : [
          { id: 'hoeren' as const, label: 'Hören', detail: 'T1–T3 · 15 Pkt.', Icon: Headphones },
          { id: 'lesen' as const, label: 'Lesen', detail: 'T1–T3 · 15 Pkt.', Icon: BookOpen },
          { id: 'schreiben' as const, label: 'Schreiben', detail: 'Formular + E-Mail · 15 Pkt.', Icon: PenLine },
          { id: 'sprechen' as const, label: 'Sprechen', detail: 'T1–T3 · 15 Pkt.', Icon: MessageCircle },
        ]),
  ];

  const enrichedExams = useMemo(
    () =>
      exams.map((exam) => {
        const prog = progressMap[exam.id];
        const completed = Boolean(prog?.passed || (prog && prog.bestPercent > 0));
        const percent = prog?.bestPercent ?? null;
        const imgSpec = getExerciseImage(
          exam.themeDe,
          exam.sourceBadge ?? meta.shortLabel,
          activeTab === 'komplett' ? 'modelltest' : activeTab
        );
        return {
          exam,
          prog,
          completed,
          percent,
          topicLabel: imgSpec.topicLabelDe,
          status: getExerciseProgressStatus(completed, percent),
        };
      }),
    [exams, progressMap, meta.shortLabel, activeTab]
  );

  const topics = useMemo(
    () => extractUniqueTopics(enrichedExams.map((e) => e.topicLabel)),
    [enrichedExams]
  );

  const libraryStats = useMemo(
    () =>
      computeExerciseLibraryStats(
        level,
        enrichedExams.map((e) => ({ completed: e.completed, percent: e.percent }))
      ),
    [level, enrichedExams]
  );

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedExams.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (selectedTopic !== 'all' && item.topicLabel !== selectedTopic) return false;
      if (!q) return true;
      const { exam } = item;
      return (
        String(exam.examNumber).includes(q) ||
        `nr. ${exam.examNumber}`.includes(q) ||
        `modellprüfung ${exam.examNumber}`.includes(q) ||
        exam.themeDe.toLowerCase().includes(q) ||
        exam.themeAr.toLowerCase().includes(q) ||
        item.topicLabel.toLowerCase().includes(q) ||
        (exam.sourceBadge?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [enrichedExams, statusFilter, selectedTopic, searchQuery]);

  const uniqueImageMap = useMemo(
    () =>
      assignUniqueExerciseImages(
        filteredExams.map(({ exam }) => ({
          id: exam.id,
          title: exam.themeDe,
          topic: exam.sourceBadge ?? meta.shortLabel,
          skill: activeTab === 'komplett' ? 'modelltest' : activeTab,
        }))
      ),
    [filteredExams, meta.shortLabel, activeTab]
  );

  const handleCardClick = (exam: TelcJuniorExam, tab: TelcLevelTabId) => {
    const unlocked = isTelcJuniorExamUnlocked(exam.examNumber, hasFullAccess, isAdmin);
    if (!unlocked) {
      onRequestUnlock(`${meta.shortLabel} · Modellprüfung ${exam.examNumber} (${exam.themeDe})`);
      return;
    }
    onOpenExam(exam, tab === 'komplett' ? (level === 'B1' ? 'lesen' : 'hoeren') : tab);
  };

  const handleStartRandom = () => {
    const unlockedExams = exams.filter((ex) =>
      isTelcJuniorExamUnlocked(ex.examNumber, hasFullAccess, isAdmin)
    );
    const pool = unlockedExams.length > 0 ? unlockedExams : exams.slice(0, 1);
    const picked = pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
    if (picked) {
      const targetTab: TelcLevelTabId =
        activeTab === 'komplett' ? (level === 'B1' ? 'lesen' : 'hoeren') : activeTab;
      onOpenExam(picked, targetTab);
    }
  };

  const getTabBadgeLabel = (tab: TelcLevelTabId): string => {
    switch (tab) {
      case 'komplett':
        return 'Modelltest';
      case 'lesen':
        return 'Lesen T1–T3';
      case 'sprachbausteine':
        return 'Sprachbausteine';
      case 'hoeren':
        return 'Hören T1–T3';
      case 'schreiben':
        return 'Schreiben';
      case 'sprechen':
        return 'Sprechen T1–T3';
    }
  };

  return (
    <div
      data-testid={`telc-level-unified-workspace-${level}`}
      className="space-y-5 min-w-0"
    >
      {level === 'A2' && (
        <TelcA2OfficialWorkspace
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onRequestUnlock={onRequestUnlock}
        />
      )}

      {/* OFFICIAL TELC FORMAT SUMMARY CARD */}
      <div className="rounded-2xl border-2 border-[#162647]/15 bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(15,27,51,0.06)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Offizielles Prüfungsformat · {meta.officialName}</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Modellprüfung Nr. 1 kostenlos</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-700">
              {meta.passSummaryDe}
            </p>
            <p dir="rtl" className="text-xs sm:text-sm font-semibold text-slate-500">
              {meta.passSummaryAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-slate-600 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
              ca. {meta.totalMinutes} Min.
            </span>
            <button
              type="button"
              data-testid={`telc-${level.toLowerCase()}-random-btn`}
              onClick={handleStartRandom}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Zufallsübung starten</span>
            </button>
            {onOpenFullExamCenter && (
              <button
                type="button"
                onClick={() => {
                  if (!hasFullAccess && !isAdmin) {
                    onRequestUnlock(`${meta.shortLabel} Komplett-Archiv`);
                    return;
                  }
                  onOpenFullExamCenter();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                {!hasFullAccess && !isAdmin && <Lock className="h-3.5 w-3.5 text-amber-600" />}
                <span>Prüfungszentrum</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MODULE TABS */}
      <nav
        aria-label={`${meta.shortLabel} Prüfungsteile`}
        data-testid={`telc-${level.toLowerCase()}-module-tabs`}
        className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_2px_12px_rgba(15,27,51,0.04)]"
      >
        <div
          role="tablist"
          className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap pb-0.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.Icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`telc-${level.toLowerCase()}-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#162647] text-white shadow-xs'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/75'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-slate-500 border border-slate-200/80'
                  }`}
                >
                  {tab.detail}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 4 KPI CARDS + STATUS FILTER + THEMEN DROPDOWN + SEARCH */}
      <ExerciseFilterStatsBar
        stats={libraryStats}
        statusFilter={statusFilter}
        onChangeStatusFilter={setStatusFilter}
        topics={topics}
        selectedTopic={selectedTopic}
        onChangeTopic={setSelectedTopic}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        searchPlaceholder="Nummer oder Thema suchen (z. B. 27)…"
        shownCount={filteredExams.length}
        testIdPrefix={`telc-${level.toLowerCase()}`}
      />

      {/* 4-COLUMN MODEL EXAMS / SINGLE-PART CARDS GRID */}
      {filteredExams.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-extrabold text-[#162647]">
            Keine Modellprüfung für die aktuelle Auswahl gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setSelectedTopic('all');
            }}
            className="inline-flex h-9 items-center rounded-xl bg-[#162647] px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            Alle {exams.length} Modellprüfungen anzeigen
          </button>
        </div>
      ) : (
        <div
          data-testid={`telc-${level.toLowerCase()}-exams-grid`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filteredExams.map(({ exam, prog, completed, percent }) => {
            const unlocked = isTelcJuniorExamUnlocked(exam.examNumber, hasFullAccess, isAdmin);

            return (
              <article
                key={`${activeTab}-${exam.id}`}
                data-testid={`telc-${level.toLowerCase()}-exam-card-${exam.examNumber}`}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all ${
                  unlocked
                    ? 'border-slate-200/90 shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:border-[#0F2B5B]/55 hover:shadow-[0_10px_24px_rgba(15,27,51,0.09)] hover:-translate-y-0.5'
                    : 'border-slate-200/80 bg-slate-50/50 hover:border-amber-300'
                }`}
              >
                {/* Top: 16:9 Unique Topic Preview Image with Kostenlos / Pro badge */}
                <ExercisePreviewImage
                  title={exam.themeDe}
                  topic={exam.sourceBadge ?? meta.shortLabel}
                  skill={activeTab === 'komplett' ? 'modelltest' : activeTab}
                  resolvedImage={uniqueImageMap[exam.id]}
                  accessBadge={
                    exam.examNumber === 1 ? 'free' : unlocked ? 'unlocked' : 'pro'
                  }
                  isCompleted={completed}
                  completedPercent={percent}
                />

                {/* Middle + Bottom */}
                <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B] tabular-nums">
                        Nr. {exam.examNumber}
                      </span>
                      <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-[10.5px] font-bold text-[#C81E1E]">
                        {getTabBadgeLabel(activeTab)}
                      </span>
                      {exam.sourceBadge && (
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 truncate max-w-[110px]">
                          {exam.sourceBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-sm font-extrabold text-[#162647] leading-snug line-clamp-2">
                      {exam.themeDe}
                    </h3>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-[11.5px] font-semibold text-slate-500 text-left line-clamp-1"
                    >
                      {exam.themeAr}
                    </p>
                  </div>

                  {/* Full-width action CTA */}
                  <button
                    type="button"
                    onClick={() => handleCardClick(exam, activeTab)}
                    className={`w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      unlocked
                        ? prog?.passed
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-[#0F2B5B] hover:bg-[#163B77] text-white'
                        : 'border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <span>Übung starten</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                        <span>Pro freischalten</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
