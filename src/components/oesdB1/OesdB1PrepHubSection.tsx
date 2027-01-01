import { useEffect, useState } from 'react';
import { getOesdB1PrepModelTestById } from '../../data/oesdB1PrepModelTests';
import type { OesdB1PrepSkillId, OesdB1PrepTestId } from '../../types/oesdB1Prep';
import type { UnifiedLearningTabId } from '../../utils/unifiedLearningStructureLogic';
import { OesdOfficialInfoTabView } from '../oesdCommon/OesdOfficialInfoTabView';
import { UnifiedLearningTabsBar } from '../oesdCommon/UnifiedLearningTabsBar';
import { OesdB1PrepModelTestsView } from './OesdB1PrepModelTestsView';
import { OesdB1PrepPrintModal } from './OesdB1PrepPrintModal';
import { OesdB1PrepTrainingView } from './OesdB1PrepTrainingView';
import { OesdB1ThemenLibrarySection } from './OesdB1ThemenLibrarySection';

interface OesdB1PrepHubSectionProps {
  initialSkill?: OesdB1PrepSkillId;
  initialTab?: UnifiedLearningTabId;
  isDozent?: boolean;
}

export function OesdB1PrepHubSection({
  initialSkill,
  initialTab = 'modelltests',
  isDozent = false,
}: OesdB1PrepHubSectionProps = {}) {
  const [activeTab, setActiveTab] = useState<UnifiedLearningTabId>(initialTab);
  const [printState, setPrintState] = useState<{
    mode: 'modelltest' | 'training';
    testId?: OesdB1PrepTestId;
    skill?: OesdB1PrepSkillId;
  } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  return (
    <section
      id="oesd-b1-vorbereitung"
      data-testid="oesd-b1-prep-hub-section"
      className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Navy GoGermany Header Banner + Unified 4-Tab Bar */}
      <div className="bg-[#0F2B5B] text-white">
        <div className="px-5 sm:px-6 py-5 space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
            GoGermany.club · ÖSD Zertifikat B1 · Komplett lokal
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-white">
            B1 ÖSD-Vorbereitung
          </h2>
          <p className="text-xs text-blue-100">
            Einheitliche Lernstruktur: Lernstoff, Teil-Übungen &amp; Transkriptionen, 4 komplette
            Modelltests mit Auswertung sowie offizielle Prüfungs-Infos.
          </p>
        </div>

        <UnifiedLearningTabsBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          testIdPrefix="oesd-b1"
          ariaLabel="B1 ÖSD Lernbereiche"
        />
      </div>

      {/* Active Tab Content */}
      <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
        {activeTab === 'lernstoff' && (
          <OesdB1PrepTrainingView
            mode="lernstoff"
            onOpenPrintModal={() => setPrintState({ mode: 'training' })}
          />
        )}

        {activeTab === 'uebungen' && (
          <div data-testid="oesd-b1-uebungen-panel" className="space-y-6">
            <OesdB1ThemenLibrarySection
              hasFullAccess={true}
              initialModule={initialSkill ?? 'lesen'}
              isDozent={isDozent}
            />
            <OesdB1PrepTrainingView
              mode="uebungen"
              onOpenPrintModal={() => setPrintState({ mode: 'training' })}
            />
          </div>
        )}

        {activeTab === 'modelltests' && (
          <OesdB1PrepModelTestsView
            initialSkill={initialSkill}
            onOpenPrintModal={(testId, skill) =>
              setPrintState({ mode: 'modelltest', testId, skill })
            }
          />
        )}

        {activeTab === 'offizielle-infos' && (
          <OesdOfficialInfoTabView
            level="B1"
            onGoToLernstoff={() => setActiveTab('lernstoff')}
            onGoToModelltests={() => setActiveTab('modelltests')}
          />
        )}
      </div>

      {printState && (
        <OesdB1PrepPrintModal
          mode={printState.mode}
          test={
            printState.mode === 'modelltest' && printState.testId
              ? getOesdB1PrepModelTestById(printState.testId)
              : undefined
          }
          initialSkill={printState.skill}
          onClose={() => setPrintState(null)}
        />
      )}
    </section>
  );
}
