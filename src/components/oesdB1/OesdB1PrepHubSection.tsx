import { BookOpenCheck, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { getOesdB1PrepModelTestById } from '../../data/oesdB1PrepModelTests';
import type {
  OesdB1PrepMainTab,
  OesdB1PrepSkillId,
  OesdB1PrepTestId,
} from '../../types/oesdB1Prep';
import { OesdB1PrepModelTestsView } from './OesdB1PrepModelTestsView';
import { OesdB1PrepPrintModal } from './OesdB1PrepPrintModal';
import { OesdB1PrepTrainingView } from './OesdB1PrepTrainingView';

interface OesdB1PrepHubSectionProps {
  initialSkill?: OesdB1PrepSkillId;
}

export function OesdB1PrepHubSection({ initialSkill }: OesdB1PrepHubSectionProps = {}) {
  const [mainTab, setMainTab] = useState<OesdB1PrepMainTab>('modelltests');
  const [printState, setPrintState] = useState<{
    mode: 'modelltest' | 'training';
    testId?: OesdB1PrepTestId;
    skill?: OesdB1PrepSkillId;
  } | null>(null);

  return (
    <section
      id="oesd-b1-vorbereitung"
      data-testid="oesd-b1-prep-hub-section"
      className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Navy GoGermany Header Banner */}
      <div className="bg-[#0F2B5B] text-white px-5 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
            GoGermany.club · Goethe-/ÖSD-Zertifikat B1 · Komplett lokal
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-white">
            B1 ÖSD-Vorbereitung
          </h2>
          <p className="text-xs text-blue-100">
            Modelltests (1–4) sowie Training &amp; Grammatik mit interaktiver Selbstkontrolle,
            Transkriptionen und Schwarz-Weiß-Lösungsblatt.
          </p>
        </div>

        {/* Two Main Tabs: Modelltests (1–4) | Training & Grammatik */}
        <div
          role="tablist"
          aria-label="B1 ÖSD-Vorbereitung Bereiche"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white/10 p-1 border border-white/15"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mainTab === 'modelltests'}
            data-testid="oesd-b1-prep-tab-modelltests"
            onClick={() => setMainTab('modelltests')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
              mainTab === 'modelltests'
                ? 'bg-[#D4AF37] text-[#0F2B5B] shadow-xs'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Modelltests (1–4)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mainTab === 'training'}
            data-testid="oesd-b1-prep-tab-training"
            onClick={() => setMainTab('training')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
              mainTab === 'training'
                ? 'bg-[#D4AF37] text-[#0F2B5B] shadow-xs'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            <span>Training &amp; Grammatik</span>
          </button>
        </div>
      </div>

      {/* Active Tab Content */}
      <div className="p-5 sm:p-6 bg-[#F8FAFC]/60">
        {mainTab === 'modelltests' ? (
          <OesdB1PrepModelTestsView
            initialSkill={initialSkill}
            onOpenPrintModal={(testId, skill) =>
              setPrintState({ mode: 'modelltest', testId, skill })
            }
          />
        ) : (
          <OesdB1PrepTrainingView
            onOpenPrintModal={() => setPrintState({ mode: 'training' })}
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
