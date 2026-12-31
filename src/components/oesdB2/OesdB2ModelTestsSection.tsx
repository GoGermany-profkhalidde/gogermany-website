import {
  BookOpen,
  CheckCircle2,
  Headphones,
  Mic,
  PenLine,
  Printer,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { OESD_B2_MODEL_TESTS, getOesdB2ModelTestById } from '../../data/oesdB2';
import type {
  OesdB2ListeningGradeResult,
  OesdB2ReadingGradeResult,
  OesdB2SkillId,
  OesdB2TestId,
  OesdB2TestUserAnswers,
} from '../../types/oesdB2ModelTests';
import {
  createEmptyTestAnswers,
  gradeOesdB2Listening,
  gradeOesdB2Reading,
  loadStoredOesdB2Answers,
  saveStoredOesdB2Answers,
} from '../../utils/oesdB2ModelTestsLogic';
import type { UnifiedLearningTabId } from '../../utils/unifiedLearningStructureLogic';
import { OesdOfficialInfoTabView } from '../oesdCommon/OesdOfficialInfoTabView';
import { UnifiedLearningTabsBar } from '../oesdCommon/UnifiedLearningTabsBar';
import { OesdB2LernstoffPrintModal } from './OesdB2LernstoffPrintModal';
import { OesdB2LernstoffView } from './OesdB2LernstoffView';
import { OesdB2ListeningView } from './OesdB2ListeningView';
import { OesdB2PrintModal } from './OesdB2PrintModal';
import { assignUniqueExerciseImages } from '../../utils/exerciseImageLogic';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';
import { OesdB2ReadingView } from './OesdB2ReadingView';
import { OesdB2SpeakingView, OesdB2WritingView } from './OesdB2WritingSpeakingViews';

const SKILL_TABS: ReadonlyArray<{
  id: OesdB2SkillId;
  label: string;
  meta: string;
}> = [
  { id: 'lesen', label: 'Leseverstehen', meta: '90 Min. · 20 Pkt.' },
  { id: 'hoeren', label: 'Hörverstehen', meta: '30 Min. · 20 Pkt.' },
  { id: 'schreiben', label: 'Schreiben', meta: '90 Min. · 30 Pkt.' },
  { id: 'sprechen', label: 'Sprechen', meta: '15–20 Min. · 30 Pkt.' },
];

function renderSkillIcon(skillId: OesdB2SkillId) {
  switch (skillId) {
    case 'lesen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-4 w-4" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-4 w-4" aria-hidden="true" />;
  }
}

interface OesdB2ModelTestsSectionProps {
  initialSkill?: OesdB2SkillId;
  initialTab?: UnifiedLearningTabId;
}

export function OesdB2ModelTestsSection({
  initialSkill,
  initialTab = 'modelltests',
}: OesdB2ModelTestsSectionProps = {}) {
  const [activeUnifiedTab, setActiveUnifiedTab] = useState<UnifiedLearningTabId>(initialTab);
  const [selectedTestId, setSelectedTestId] = useState<OesdB2TestId>('test-1');
  const [activeSkill, setActiveSkill] = useState<OesdB2SkillId>(initialSkill ?? 'lesen');
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [showLernstoffPrint, setShowLernstoffPrint] = useState(false);

  useEffect(() => {
    if (initialSkill) {
      setActiveSkill(initialSkill);
    }
  }, [initialSkill]);

  useEffect(() => {
    setActiveUnifiedTab(initialTab);
  }, [initialTab]);

  const [answersByTest, setAnswersByTest] = useState<Record<OesdB2TestId, OesdB2TestUserAnswers>>(
    () => ({
      'test-1': loadStoredOesdB2Answers(getOesdB2ModelTestById('test-1')),
      'test-2': loadStoredOesdB2Answers(getOesdB2ModelTestById('test-2')),
      'test-3': loadStoredOesdB2Answers(getOesdB2ModelTestById('test-3')),
    })
  );

  const [readingGrades, setReadingGrades] = useState<
    Partial<Record<OesdB2TestId, OesdB2ReadingGradeResult>>
  >({});
  const [listeningGrades, setListeningGrades] = useState<
    Partial<Record<OesdB2TestId, OesdB2ListeningGradeResult>>
  >({});

  const currentTest = getOesdB2ModelTestById(selectedTestId);
  const currentAnswers = answersByTest[selectedTestId];

  useEffect(() => {
    saveStoredOesdB2Answers(selectedTestId, currentAnswers);
  }, [selectedTestId, currentAnswers]);

  const handleUpdateAnswers = useCallback(
    (updater: (prev: OesdB2TestUserAnswers) => OesdB2TestUserAnswers) => {
      setAnswersByTest((prev) => ({
        ...prev,
        [selectedTestId]: updater(prev[selectedTestId]),
      }));
    },
    [selectedTestId]
  );

  const handleEvaluateReading = () => {
    const result = gradeOesdB2Reading(currentTest, currentAnswers);
    setReadingGrades((prev) => ({ ...prev, [selectedTestId]: result }));
  };

  const handleResetReading = () => {
    const empty = createEmptyTestAnswers(currentTest);
    handleUpdateAnswers((prev) => ({
      ...prev,
      readingTask1: empty.readingTask1,
      readingTask2: empty.readingTask2,
      readingTask3: empty.readingTask3,
      readingTask4: empty.readingTask4,
    }));
    setReadingGrades((prev) => {
      const next = { ...prev };
      delete next[selectedTestId];
      return next;
    });
  };

  const handleEvaluateListening = () => {
    const result = gradeOesdB2Listening(currentTest, currentAnswers);
    setListeningGrades((prev) => ({ ...prev, [selectedTestId]: result }));
  };

  const handleResetListening = () => {
    const empty = createEmptyTestAnswers(currentTest);
    handleUpdateAnswers((prev) => ({
      ...prev,
      listeningTask1: empty.listeningTask1,
      listeningTask2: empty.listeningTask2,
    }));
    setListeningGrades((prev) => {
      const next = { ...prev };
      delete next[selectedTestId];
      return next;
    });
  };

  const uniqueTestImages = useMemo(
    () =>
      assignUniqueExerciseImages(
        OESD_B2_MODEL_TESTS.map((modelTest) => ({
          id: modelTest.id,
          title: `ÖSD B2 Test ${modelTest.testNumber} ${modelTest.subtitle}`,
          topic: modelTest.subtitle,
          skill: activeSkill,
        }))
      ),
    [activeSkill]
  );

  return (
    <section
      id="oesd-b2-model-tests"
      data-testid="oesd-b2-model-tests-section"
      className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Header Banner + Unified 4-Tab Bar */}
      <div className="bg-[#0F2B5B] text-white">
        <div className="px-5 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
              GoGermany.club · ÖSD Zertifikat B2 · Komplett lokal
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              B2 ÖSD-Vorbereitung · Test 1, Test 2 &amp; Test 3
            </h2>
            <p className="text-xs text-blue-100">
              Einheitliche Lernstruktur: Lernstoff, Teil-Übungen &amp; Transkriptionen, 3 komplette
              Modelltests mit Auswertung sowie offizielle Prüfungs-Infos.
            </p>
          </div>

          {activeUnifiedTab === 'modelltests' && (
            <button
              type="button"
              data-testid="oesd-b2-open-print-modal-btn"
              onClick={() => setShowPrintModal(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-4 py-2.5 text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Druck- &amp; Lösungsblatt (SW)</span>
            </button>
          )}
        </div>

        <UnifiedLearningTabsBar
          activeTab={activeUnifiedTab}
          onSelectTab={setActiveUnifiedTab}
          testIdPrefix="oesd-b2"
          ariaLabel="B2 ÖSD Lernbereiche"
        />
      </div>

      {/* Tab 1: Lernstoff */}
      {activeUnifiedTab === 'lernstoff' && (
        <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
          <OesdB2LernstoffView
            mode="lernstoff"
            onOpenPrintModal={() => setShowLernstoffPrint(true)}
          />
        </div>
      )}

      {/* Tab 2: Übungen */}
      {activeUnifiedTab === 'uebungen' && (
        <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
          <OesdB2LernstoffView
            mode="uebungen"
            onOpenPrintModal={() => setShowLernstoffPrint(true)}
          />
        </div>
      )}

      {/* Tab 4: Offizielle Infos */}
      {activeUnifiedTab === 'offizielle-infos' && (
        <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
          <OesdOfficialInfoTabView
            level="B2"
            onGoToLernstoff={() => setActiveUnifiedTab('lernstoff')}
            onGoToModelltests={() => setActiveUnifiedTab('modelltests')}
          />
        </div>
      )}

      {/* Tab 3: Modelltests (Test 1 / Test 2 / Test 3 Selector + 4 Skill Tabs) */}
      {activeUnifiedTab === 'modelltests' && (
        <>
          <div className="p-5 sm:p-6 border-b border-slate-200 bg-[#F8FAFC] space-y-4">
        <div
          role="tablist"
          aria-label="ÖSD B2 Modelltest auswählen"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {OESD_B2_MODEL_TESTS.map((modelTest) => {
            const active = modelTest.id === selectedTestId;
            const rGrade = readingGrades[modelTest.id];
            const lGrade = listeningGrades[modelTest.id];
            return (
              <button
                key={modelTest.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`oesd-b2-select-${modelTest.id}`}
                onClick={() => setSelectedTestId(modelTest.id)}
                className={`group overflow-hidden rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between bg-white ${
                  active
                    ? 'border-[#0F2B5B] ring-2 ring-[#D4AF37]/60 shadow-md'
                    : 'border-slate-200 hover:border-[#0F2B5B]/50 hover:shadow-sm'
                }`}
              >
                <ExercisePreviewImage
                  title={`ÖSD B2 Test ${modelTest.testNumber} ${modelTest.subtitle}`}
                  topic={modelTest.subtitle}
                  skill={activeSkill}
                  resolvedImage={uniqueTestImages[modelTest.id]}
                  accessBadge="free"
                  topLeftBadge={`Test ${modelTest.testNumber}`}
                  roundedClass="rounded-none"
                />

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B]">
                        Modelltest {modelTest.testNumber}
                      </span>
                      {active && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0F2B5B]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                          <span>Aktiv</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-sm font-extrabold text-[#0F2B5B]">
                      ÖSD B2 – Test {modelTest.testNumber}
                    </h3>
                    <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                      {modelTest.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {(rGrade || lGrade) && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 text-[11px] font-bold">
                        {rGrade && (
                          <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-emerald-800">
                            Lesen: {rGrade.totalPointsEarned}/{rGrade.totalMaxPoints}
                          </span>
                        )}
                        {lGrade && (
                          <span className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[#0F2B5B]">
                            Hören: {lGrade.totalPointsEarned}/{lGrade.totalMaxPoints}
                          </span>
                        )}
                      </div>
                    )}

                    <span
                      className={`w-full min-h-[34px] inline-flex items-center justify-center rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                        active
                          ? 'bg-[#0F2B5B] text-white'
                          : 'bg-[#F1F5F9] text-[#0F2B5B] group-hover:bg-[#0F2B5B] group-hover:text-white'
                      }`}
                    >
                      {active ? 'Ausgewählt' : 'Modelltest öffnen →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4 Skill Tabs (NO Sprachbausteine!) */}
        <div
          role="tablist"
          aria-label="Prüfungsteil auswählen"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2"
        >
          {SKILL_TABS.map((tab) => {
            const active = tab.id === activeSkill;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`oesd-b2-skill-tab-${tab.id}`}
                onClick={() => setActiveSkill(tab.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                  active
                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    active ? 'bg-white/15 text-[#FDE68A]' : 'bg-slate-100 text-[#0F2B5B]'
                  }`}
                >
                  {renderSkillIcon(tab.id)}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold truncate">{tab.label}</p>
                  <p
                    className={`text-[11px] truncate ${
                      active ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {tab.meta}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Skill Content */}
      <div className="p-5 sm:p-6 bg-[#F8FAFC]/40">
        {activeSkill === 'lesen' && (
          <OesdB2ReadingView
            test={currentTest}
            answers={currentAnswers}
            grade={readingGrades[selectedTestId] ?? null}
            onUpdateAnswers={handleUpdateAnswers}
            onEvaluate={handleEvaluateReading}
            onReset={handleResetReading}
          />
        )}

        {activeSkill === 'hoeren' && (
          <OesdB2ListeningView
            test={currentTest}
            answers={currentAnswers}
            grade={listeningGrades[selectedTestId] ?? null}
            onUpdateAnswers={handleUpdateAnswers}
            onEvaluate={handleEvaluateListening}
            onReset={handleResetListening}
          />
        )}

        {activeSkill === 'schreiben' && (
          <OesdB2WritingView
            test={currentTest}
            answers={currentAnswers}
            onUpdateAnswers={handleUpdateAnswers}
          />
        )}

        {activeSkill === 'sprechen' && (
          <OesdB2SpeakingView
            test={currentTest}
            answers={currentAnswers}
            onUpdateAnswers={handleUpdateAnswers}
          />
        )}
          </div>
        </>
      )}

      {showPrintModal && (
        <OesdB2PrintModal
          test={currentTest}
          initialSkill={activeSkill}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {showLernstoffPrint && (
        <OesdB2LernstoffPrintModal onClose={() => setShowLernstoffPrint(false)} />
      )}
    </section>
  );
}
