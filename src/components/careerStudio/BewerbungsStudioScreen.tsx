import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  FileCheck2,
  FileText,
  LayoutGrid,
} from 'lucide-react';
import {
  CareerPresetId,
  CareerStudioView,
  CoverLetterInput,
  CvData,
  CvTemplateId,
  Din5008LetterData,
} from '../../types/careerStudio';
import {
  applyCareerPresetToWorkspace,
  buildDin5008CoverLetter,
  createDefaultCoverLetterInput,
  createDefaultCvData,
  loadCoverLetterDraft,
  loadCvDraft,
  normalizeCvTemplateId,
  saveCoverLetterDraft,
  saveCvDraft,
} from '../../utils/careerStudioEngine';
import { CareerStudioHeroSection } from './CareerStudioHeroSection';
import { CoverLetterGeneratorTool } from './CoverLetterGeneratorTool';
import { CoverLetterPreviewSheet } from './CoverLetterPreviewSheet';
import { CvGeneratorTool } from './CvGeneratorTool';
import { CvPreviewSheet } from './CvPreviewSheet';
import { TemplateAndPresetBar } from './TemplateAndPresetBar';

interface BewerbungsStudioScreenProps {
  onBackHome: () => void;
  initialView?: CareerStudioView;
  canPrint?: boolean;
  prefill?: {
    fullName?: string;
    email?: string;
    targetProfession?: string;
    targetEmployer?: string;
    presetId?: CareerPresetId;
  };
}

type ActivePrintDocument = 'cv' | 'cover-letter';

export const BewerbungsStudioScreen: React.FC<BewerbungsStudioScreenProps> = ({
  onBackHome,
  initialView = 'home',
  canPrint = false,
  prefill,
}) => {
  const [activeView, setActiveView] = useState<CareerStudioView>(initialView);
  const [printTarget, setPrintTarget] = useState<ActivePrintDocument>('cv');
  const [activePresetId, setActivePresetId] = useState<CareerPresetId | null>(null);
  const [presetNotice, setPresetNotice] = useState<string | null>(null);

  const [cvData, setCvData] = useState<CvData>(() =>
    loadCvDraft(createDefaultCvData(prefill))
  );

  const [coverInput, setCoverInput] = useState<CoverLetterInput>(() =>
    loadCoverLetterDraft(createDefaultCoverLetterInput(prefill))
  );

  const [coverLetter, setCoverLetter] = useState<Din5008LetterData>(() =>
    buildDin5008CoverLetter(loadCoverLetterDraft(createDefaultCoverLetterInput(prefill)))
  );

  const activeTemplate: CvTemplateId = normalizeCvTemplateId(cvData.theme);

  // Sync external initialView updates
  useEffect(() => {
    setActiveView(initialView);
  }, [initialView]);

  // Apply optional profession/employer prefill when arriving from Ausbildungsplätze für Marokkaner
  useEffect(() => {
    const prof = prefill?.targetProfession?.trim();
    const emp = prefill?.targetEmployer?.trim();
    if (!prof && !emp) return;

    const baseCv = prefill?.presetId
      ? applyCareerPresetToWorkspace(prefill.presetId, cvData, coverInput)?.cv ?? cvData
      : cvData;
    const baseCover = prefill?.presetId
      ? applyCareerPresetToWorkspace(prefill.presetId, cvData, coverInput)?.coverInput ?? coverInput
      : coverInput;

    const nextCv: CvData = {
      ...baseCv,
      goal: 'ausbildung',
      targetTitle: prof ? `Bewerbung um einen Ausbildungsplatz als ${prof}` : baseCv.targetTitle,
    };

    const nextCover: CoverLetterInput = {
      ...baseCover,
      applicationType: 'ausbildung',
      targetRole: prof || baseCover.targetRole,
      targetOrganization: emp || baseCover.targetOrganization,
    };

    setCvData(nextCv);
    setCoverInput(nextCover);
    setCoverLetter(buildDin5008CoverLetter(nextCover));
    if (prefill?.presetId) {
      setActivePresetId(prefill.presetId);
    }
    setPresetNotice(
      emp && prof
        ? `Vorauswahl geladen: „${prof}“ bei „${emp}“. Dein Lebenslauf & Anschreiben sind sofort bearbeitbar!`
        : `Vorauswahl geladen: „${prof || emp}“. Dein Lebenslauf & Anschreiben sind sofort bearbeitbar!`
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.targetProfession, prefill?.targetEmployer, prefill?.presetId]);

  // Persist drafts locally so users never lose progress on refresh
  useEffect(() => {
    saveCvDraft(cvData);
  }, [cvData]);

  useEffect(() => {
    saveCoverLetterDraft(coverInput);
  }, [coverInput]);

  // Enable clean DIN-A4 printing while this studio is mounted
  useEffect(() => {
    document.body.classList.add('gg-printing-worksheet');
    return () => {
      document.body.classList.remove('gg-printing-worksheet');
    };
  }, []);

  const triggerDinA4Print = (doc: ActivePrintDocument) => {
    if (!canPrint) return;
    setPrintTarget(doc);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const handleSelectTemplate = (templateId: CvTemplateId) => {
    setCvData((prev) => ({
      ...prev,
      theme: templateId,
    }));
  };

  const handleLoadProfessionPreset = (presetId: CareerPresetId) => {
    const applied = applyCareerPresetToWorkspace(presetId, cvData, coverInput);
    if (!applied) return;
    setCvData(applied.cv);
    setCoverInput(applied.coverInput);
    setCoverLetter(applied.letter);
    setActivePresetId(presetId);
    setPresetNotice(
      `„${applied.presetLabel}“ wurde mit 1 Klick in Lebenslauf & Motivationsschreiben geladen. Alle Felder sind sofort bearbeitbar!`
    );
    if (activeView === 'home') {
      setActiveView('cv');
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10"
      data-testid="bewerbungs-studio-screen"
    >
      {/* Interactive Web Workspace (hidden cleanly during @media print) */}
      <div className="gg-no-print">
        {/* Top Studio Navigation Bar */}
        <header className="bg-[#0B1426] text-white border-b border-white/10 sticky top-0 z-30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zurück</span>
              </button>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FBBF24] text-[#0B1426] flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-white">
                    GoGermany · Bewerbungs-Studio
                  </p>
                  <p className="text-[11px] text-slate-400 leading-tight">
                    Karriere, Ausbildung &amp; Jobsuche in Deutschland
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Tool Tabs */}
            <nav
              aria-label="Werkzeuge im Bewerbungs-Studio"
              className="inline-flex items-center rounded-xl bg-white/10 p-1 gap-1 max-w-full overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => setActiveView('home')}
                aria-current={activeView === 'home' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeView === 'home'
                    ? 'bg-white text-[#0B1426]'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Übersicht</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView('cv')}
                aria-current={activeView === 'cv' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeView === 'cv'
                    ? 'bg-[#FBBF24] text-[#0B1426]'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Lebenslauf<span className="hidden sm:inline"> (CV)</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView('cover-letter')}
                aria-current={activeView === 'cover-letter' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeView === 'cover-letter'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Motivationsbrief</span>
              </button>
            </nav>
          </div>
        </header>

        {/* Studio Main Content */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Unified 5-Template Picker + 1-Click Profession Preset Loader */}
          <TemplateAndPresetBar
            activeTemplate={activeTemplate}
            onSelectTemplate={handleSelectTemplate}
            activePresetId={activePresetId}
            onLoadPreset={handleLoadProfessionPreset}
            presetNotice={presetNotice}
          />

          {activeView === 'home' && (
            <CareerStudioHeroSection
              onSelectCv={() => setActiveView('cv')}
              onSelectCoverLetter={() => setActiveView('cover-letter')}
            />
          )}

          {activeView === 'cv' && (
            <CvGeneratorTool
              cvData={cvData}
              onChange={setCvData}
              onPrintCv={() => triggerDinA4Print('cv')}
              onSwitchToCoverLetter={() => setActiveView('cover-letter')}
              prefill={prefill}
            />
          )}

          {activeView === 'cover-letter' && (
            <CoverLetterGeneratorTool
              input={coverInput}
              onInputChange={setCoverInput}
              letter={coverLetter}
              onLetterChange={setCoverLetter}
              cvData={cvData}
              onPhotoChange={(photoDataUrl) =>
                setCvData((prev) => ({ ...prev, photoDataUrl }))
              }
              onPhotoFrameChange={(photoFrame) =>
                setCvData((prev) => ({ ...prev, photoFrame }))
              }
              onPrintLetter={() => triggerDinA4Print('cover-letter')}
            />
          )}
        </main>
      </div>

      {/* Pure DIN-A4 Print Container (Visible ONLY during window.print() / Save as PDF) */}
      <div className="gg-print-sheet hidden print:block">
        {printTarget === 'cv' ? (
          <CvPreviewSheet data={cvData} forPrint />
        ) : (
          <CoverLetterPreviewSheet
            letter={coverLetter}
            templateId={activeTemplate}
            photoDataUrl={cvData.photoDataUrl}
            photoFrame={cvData.photoFrame}
            showPhoto={coverInput.showPhotoInHeader}
            forPrint
          />
        )}
      </div>
    </div>
  );
};
