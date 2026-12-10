import {
  ArrowRight,
  Award,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Headphones,
  Lock,
  MessageCircle,
  PenLine,
  Puzzle,
} from 'lucide-react';
import {
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_META,
  TELC_B2_OFFICIAL_EXAMS,
} from '../../data/telcB2OfficialCatalog';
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
import {
  TELC_B2_HV_TEIL1_TOPICS,
  TELC_B2_HV_TEIL2_TOPICS,
  TELC_B2_HV_TEIL3_TOPICS,
  TELC_B2_LESEN_TEIL2_TOPICS,
  TELC_B2_LESEN_TEIL3_TOPICS,
  TELC_B2_SB_TEIL1_TOPICS,
  TELC_B2_SB_TEIL2_TOPICS,
  TELC_B2_SCHREIBEN_TASKS,
} from '../../utils/telcB2AlleTeileLogic';
import { TELC_B2_LESEN_TEIL1_TOPICS } from '../../utils/telcB2LesenTeil1Logic';
import { TELC_THEMEN_CATALOG } from '../../utils/telcThemenLogic';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import { TelcB2LesenTeil1GridView } from './TelcB2LesenTeil1GridView';
import { TelcB2MuendlichT23Section } from './TelcB2MuendlichT23Section';
import { TelcB2SchreibenHubView } from './TelcB2SchreibenHubView';
import { TelcB2SectionTopicGridView } from './TelcB2SectionTopicGridView';
import { TelcB2SprechenMasterTrainer } from './TelcB2SprechenMasterTrainer';
import { TelcThemenTrainerPanel } from './TelcThemenTrainerPanel';

export interface TelcB2UnifiedWorkspaceProps {
  activeTab: TelcB2ModuleTabId;
  onChangeTab: (tab: TelcB2ModuleTabId) => void;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  lesenT1Progress: TelcB2LesenTeil1ProgressMap;
  alleTeileProgress: TelcB2AlleTeileProgressMap;
  onSelectLesenT1Topic: (topic: TelcB2LesenTeil1Topic) => void;
  onStartMixedLesenT1: () => void;
  onUnlockLesenT1Topic: (topic: TelcB2LesenTeil1Topic) => void;
  onSelectAlleTeileTopic: (section: TelcB2GridSectionKey, topicId: string) => void;
  onStartMixedAlleTeile: (section: TelcB2GridSectionKey) => void;
  onUnlockAlleTeileTopic: (
    section: TelcB2GridSectionKey,
    topic: TelcB2GridTopicSummary
  ) => void;
  onSelectSchreibenTask: (task: TelcB2SchreibenTask) => void;
  onStartMixedSchreiben: () => void;
  onUnlockSchreibenTask: (task: TelcB2SchreibenTask) => void;
  onOpenTelcB2Official: (
    examIdOrNumber: string | (1 | 2 | 3 | 4 | 5 | 6),
    initialTab?: TelcB2SubtestTabId
  ) => void;
  onOpenFullExamCenter: () => void;
  onOpenUnifiedExtraSets: () => void;
  onUnlockArea?: (areaLabel: string) => void;
}

const MODULE_TABS: {
  id: TelcB2ModuleTabId;
  label: string;
  count: number;
  Icon: typeof BookOpen;
}[] = [
  {
    id: 'lesen-t1',
    label: 'Lesen Teil 1',
    count: TELC_B2_LESEN_TEIL1_TOPICS.length,
    Icon: BookOpen,
  },
  {
    id: 'lesen-t2',
    label: 'Lesen Teil 2',
    count: TELC_B2_LESEN_TEIL2_TOPICS.length,
    Icon: BookOpen,
  },
  {
    id: 'lesen-t3',
    label: 'Lesen Teil 3',
    count: TELC_B2_LESEN_TEIL3_TOPICS.length,
    Icon: BookOpen,
  },
  {
    id: 'sb-t1',
    label: 'Sprachbausteine Teil 1',
    count: TELC_B2_SB_TEIL1_TOPICS.length,
    Icon: Puzzle,
  },
  {
    id: 'sb-t2',
    label: 'Sprachbausteine Teil 2',
    count: TELC_B2_SB_TEIL2_TOPICS.length,
    Icon: Puzzle,
  },
  {
    id: 'hoeren-t1',
    label: 'Hören Teil 1',
    count: TELC_B2_HV_TEIL1_TOPICS.length,
    Icon: Headphones,
  },
  {
    id: 'hoeren-t2',
    label: 'Hören Teil 2',
    count: TELC_B2_HV_TEIL2_TOPICS.length,
    Icon: Headphones,
  },
  {
    id: 'hoeren-t3',
    label: 'Hören Teil 3',
    count: TELC_B2_HV_TEIL3_TOPICS.length,
    Icon: Headphones,
  },
  {
    id: 'schreiben',
    label: 'Schreiben',
    count: TELC_B2_SCHREIBEN_TASKS.length,
    Icon: PenLine,
  },
  {
    id: 'sprechen',
    label: 'Sprechen',
    count:
      TELC_B2_MUENDLICH_T23_ALL_TOPICS.length +
      GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.length +
      TELC_B2_OFFICIAL_EXAMS.length,
    Icon: MessageCircle,
  },
  {
    id: 'themen-b1-c1',
    label: 'Themen B1–C1',
    count: TELC_THEMEN_CATALOG.length,
    Icon: GraduationCap,
  },
  {
    id: 'komplett',
    label: 'Komplette Prüfungen',
    count:
      GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.length + TELC_B2_OFFICIAL_EXAMS.length,
    Icon: FileCheck2,
  },
];

export function TelcB2UnifiedWorkspace({
  activeTab,
  onChangeTab,
  hasFullAccess,
  isAdmin = false,
  lesenT1Progress,
  alleTeileProgress,
  onSelectLesenT1Topic,
  onStartMixedLesenT1,
  onUnlockLesenT1Topic,
  onSelectAlleTeileTopic,
  onStartMixedAlleTeile,
  onUnlockAlleTeileTopic,
  onSelectSchreibenTask,
  onStartMixedSchreiben,
  onUnlockSchreibenTask,
  onOpenTelcB2Official,
  onOpenFullExamCenter,
  onOpenUnifiedExtraSets,
  onUnlockArea,
}: TelcB2UnifiedWorkspaceProps) {
  const allOfficialExams = [
    ...GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.map((ex) => ({
      ...ex,
      groupLabel: `GoGermany Komplettpaket · Prüfung ${ex.examNumber}`,
      isKomplettpaket: true,
    })),
    ...TELC_B2_OFFICIAL_EXAMS.map((ex) => ({
      ...ex,
      groupLabel: ex.label,
      isKomplettpaket: false,
    })),
  ];

  const handleStartMixedOfficialSubtest = (subtest: 'sprechen') => {
    const unlocked = allOfficialExams.filter(
      (ex) => ex.isFreeForGuests || hasFullAccess || isAdmin
    );
    const pool = unlocked.length > 0 ? unlocked : allOfficialExams.slice(0, 1);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
    if (chosen) {
      onOpenTelcB2Official(chosen.id, subtest);
    }
  };

  return (
    <div data-testid="telc-b2-unified-workspace" className="space-y-5 min-w-0">
      {/* HORIZONTAL SCROLLABLE 11-TAB PILL NAVIGATION BAR */}
      <nav
        aria-label="TELC B2 Prüfungsteile"
        data-testid="telc-b2-module-tabs"
        className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_2px_12px_rgba(15,27,51,0.04)] min-w-0"
      >
        <div
          role="tablist"
          aria-label="Prüfungsteil wählen"
          className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap pb-0.5"
        >
          {MODULE_TABS.map((tab) => {
            const Icon = tab.Icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`telc-b2-tab-${tab.id}`}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                  active
                    ? 'bg-[#162647] text-white shadow-xs'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/75'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                    active
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-slate-500 border border-slate-200/80'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* TAB 1: LESEN TEIL 1 (46 THEMEN) */}
      {activeTab === 'lesen-t1' && (
        <TelcB2LesenTeil1GridView
          embedded
          progressMap={lesenT1Progress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onBackToTelcB2={() => onChangeTab('komplett')}
          onSelectTopic={onSelectLesenT1Topic}
          onStartMixed={onStartMixedLesenT1}
          onRequestUnlock={onUnlockLesenT1Topic}
        />
      )}

      {/* TAB 2: LESEN TEIL 2 (32 THEMEN) */}
      {activeTab === 'lesen-t2' && (
        <TelcB2SectionTopicGridView
          section="lesenTeil2"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 3: LESEN TEIL 3 (33 THEMEN) */}
      {activeTab === 'lesen-t3' && (
        <TelcB2SectionTopicGridView
          section="lesenTeil3"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 4: SPRACHBAUSTEINE TEIL 1 (35 THEMEN) */}
      {activeTab === 'sb-t1' && (
        <TelcB2SectionTopicGridView
          section="sprachbausteineTeil1"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 5: SPRACHBAUSTEINE TEIL 2 (37 THEMEN) */}
      {activeTab === 'sb-t2' && (
        <TelcB2SectionTopicGridView
          section="sprachbausteineTeil2"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 6: HÖREN TEIL 1 (12 THEMEN · GLOBALVERSTEHEN) */}
      {activeTab === 'hoeren-t1' && (
        <TelcB2SectionTopicGridView
          section="hoerverstehenTeil1"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 7: HÖREN TEIL 2 (10 THEMEN · DETAILVERSTEHEN) */}
      {activeTab === 'hoeren-t2' && (
        <TelcB2SectionTopicGridView
          section="hoerverstehenTeil2"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 8: HÖREN TEIL 3 (10 THEMEN · SELEKTIVES VERSTEHEN) */}
      {activeTab === 'hoeren-t3' && (
        <TelcB2SectionTopicGridView
          section="hoerverstehenTeil3"
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTopic={onSelectAlleTeileTopic}
          onStartMixed={onStartMixedAlleTeile}
          onRequestUnlock={onUnlockAlleTeileTopic}
        />
      )}

      {/* TAB 9: SCHREIBEN (2 BILINGUAL CARDS + 6 TASKS) */}
      {activeTab === 'schreiben' && (
        <TelcB2SchreibenHubView
          progressMap={alleTeileProgress}
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onSelectTask={onSelectSchreibenTask}
          onStartMixed={onStartMixedSchreiben}
          onRequestUnlock={onUnlockSchreibenTask}
        />
      )}

      {/* TAB 10: SPRECHEN (TEIL 2 & 3 DISKUSSION & PROBLEMLÖSUNG + MASTER-TRAINER + ALL 10 OFFICIAL EXAMS) */}
      {activeTab === 'sprechen' && (
        <section
          data-testid="telc-b2-subtest-hub-sprechen"
          className="space-y-6 pb-10"
        >
          <TelcB2MuendlichT23Section
            hasFullAccess={hasFullAccess}
            isAdmin={isAdmin}
            onRequestUnlock={onUnlockArea}
          />

          <TelcB2SprechenMasterTrainer />

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-[#ECFDF5] border-emerald-200/80 text-emerald-700">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#162647]">
                    Sprechen — Teil 1 bis 3 (Mündliche Prüfung B2)
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-500">
                    Max. 75 Punkte · 15 Minuten · Präsentation, Diskussion &amp; Problemlösung mit Redemitteln
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-testid="telc-b2-mixed-btn-sprechen"
                onClick={() => handleStartMixedOfficialSubtest('sprechen')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span aria-hidden="true">🎲</span>
                <span>Gemischte Aufgabe starten</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {allOfficialExams.map((ex) => {
              const locked = !ex.isFreeForGuests && !hasFullAccess && !isAdmin;
              return (
                <button
                  key={`sprechen-${ex.id}`}
                  type="button"
                  onClick={() => onOpenTelcB2Official(ex.id, 'sprechen')}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      ex.isFreeForGuests ? 'bg-emerald-600' : 'bg-[#162647]'
                    }`}
                  />
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wide text-[#C81E1E]">
                        {ex.groupLabel}
                      </span>
                      {ex.isFreeForGuests ? (
                        <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                          Kostenlos
                        </span>
                      ) : locked ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Konto</span>
                        </span>
                      ) : (
                        <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                          Frei
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug">
                      {ex.themeDe}
                    </h3>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500">
                      {ex.themeAr}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                    <span>Sprechen öffnen</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 11: TELC THEMEN B1 · B2 · C1 HOCHSCHULE (21 STRUKTURIERTE THEMEN) */}
      {activeTab === 'themen-b1-c1' && <TelcThemenTrainerPanel defaultLevel="B2" />}

      {/* TAB 12: KOMPLETTE PRÜFUNGEN (100% PRESERVED: 4 KOMPLETTPAKET + 6 MODELLPRÜFUNGEN + ARCHIV) */}
      {activeTab === 'komplett' && (
        <div className="space-y-6 pb-10">
          {/* IMPORTED GOGERMANY TELC B2 KOMPLETTPAKET (4 EXAMS) */}
          <div
            data-testid="telc-b2-komplettpaket-section"
            className="rounded-2xl border-2 border-[#162647]/15 bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(15,27,51,0.06)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#162647] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-[#FBBF24]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.brand} Komplettpaket ·{' '}
                    {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.author}
                  </span>
                </span>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] mt-1.5">
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.format} – 4 Komplett-Prüfungen
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Schriftlich max.{' '}
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.writtenMax} Pkt. (mind.{' '}
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.passWrittenMin}) · Mündlich
                  max. {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.oralMax} Pkt. (mind.{' '}
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.passOralMin}) ={' '}
                  {GOGERMANY_TELC_B2_KOMPLETTPAKET_META.scoring.totalMax} Punkte.
                </p>
              </div>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                Prüfung 1 kostenlos · Direkt integriert
              </span>
            </div>

            <div
              data-testid="telc-b2-komplettpaket-grid"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS.map((ex) => {
                const locked = !ex.isFreeForGuests && !hasFullAccess && !isAdmin;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    data-testid={`telc-b2-komplettpaket-card-${ex.examNumber}`}
                    onClick={() => onOpenTelcB2Official(ex.id, 'leseverstehen')}
                    className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] hover:bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1.5 ${
                        ex.isFreeForGuests
                          ? 'bg-emerald-600'
                          : 'bg-gradient-to-r from-[#162647] to-[#C81E1E]'
                      }`}
                    />
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                          telc Deutsch B2 – Prüfung {ex.examNumber}
                        </span>
                        {ex.isFreeForGuests ? (
                          <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Kostenlos
                          </span>
                        ) : locked ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Konto</span>
                          </span>
                        ) : (
                          <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Freigeschaltet
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug">
                        {ex.themeDe}
                      </h3>
                      <p dir="rtl" className="text-xs font-semibold text-slate-500">
                        {ex.themeAr}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                      <span>Aufgaben 1–60 · Schreiben &amp; Sprechen</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* OFFICIAL TELC B2 (S10/S30) 6 COMPLETE MODEL EXAMS GRID */}
          <div
            data-testid="telc-b2-6-exams-section"
            className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_14px_rgba(15,27,51,0.04)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-white">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Offizielles telc Deutsch B2 Modell · S10/S30</span>
                </span>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647] mt-1.5">
                  6 komplette telc B2 Modellprüfungen (Prüfung 1 – 6)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Exakte Aufgabenstruktur (1–60) · Leseverstehen (75) · Sprachbausteine (30) ·
                  Hörverstehen (75) · Schreiben (45) · Sprechen (75) = 300 Punkte.
                </p>
              </div>
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                B2 Prüfung 1 kostenlos für Gäste
              </span>
            </div>

            <div
              data-testid="telc-b2-6-exams-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              {TELC_B2_OFFICIAL_EXAMS.map((ex) => {
                const locked = !ex.isFreeForGuests && !hasFullAccess && !isAdmin;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    data-testid={`telc-b2-exam-card-${ex.examNumber}`}
                    onClick={() => onOpenTelcB2Official(ex.id, 'leseverstehen')}
                    className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] hover:bg-white p-4 sm:p-5 text-left hover:border-[#C81E1E]/60 hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 ${
                        ex.isFreeForGuests ? 'bg-emerald-600' : 'bg-[#162647]'
                      }`}
                    />
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                          {ex.label}
                        </span>
                        {ex.isFreeForGuests ? (
                          <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                            Kostenlos
                          </span>
                        ) : locked ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Konto</span>
                          </span>
                        ) : (
                          <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                            Freigeschaltet
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647] leading-snug">
                        {ex.themeDe}
                      </h3>
                      <p dir="rtl" className="text-xs font-semibold text-slate-500">
                        {ex.themeAr}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                      <span>Alle 5 Subtests · 300 Pkt.</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* EXTRA SETS + CLASSIC ARCHIVE QUICK LINKS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={onOpenUnifiedExtraSets}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white hover:border-[#162647]/45 p-4 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#162647] text-[#FBBF24]">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#162647]">
                    15 Extra-Prüfungssets (Split-Screen)
                  </p>
                  <p className="text-xs text-slate-500">
                    Zusätzliche B2-Übungssets mit Timer &amp; Merkliste
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenFullExamCenter}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white hover:border-[#162647]/45 p-4 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E] border border-rose-200/80">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#162647]">
                    Klassisches TELC B2 Archiv
                  </p>
                  <p className="text-xs text-slate-500">
                    Alle bisherigen Prüfungs-Simulationen öffnen
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
