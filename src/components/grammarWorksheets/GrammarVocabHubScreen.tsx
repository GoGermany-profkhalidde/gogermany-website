import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookText,
  FileSpreadsheet,
  Printer,
  SlidersHorizontal,
} from 'lucide-react';
import { GRAMMAR_WORKSHEET_TOPICS } from '../../data/grammarWorksheets/grammarTopicsData';
import { THEMATIC_VOCAB_LISTS } from '../../data/grammarWorksheets/thematicVocabData';
import {
  GrammarPrintMode,
  GrammarVocabTabId,
  GrammarWorksheetTopic,
  ThematicVocabList,
} from '../../types/grammarWorksheets';
import { ExerciseGeneratorBuilder } from './ExerciseGeneratorBuilder';
import { GrammarTopicWorksheetCard } from './GrammarTopicWorksheetCard';
import { ThematicVocabSection } from './ThematicVocabSection';
import { WorksheetPrintSheet } from './WorksheetPrintSheet';
import { SelectionTranslateToggle } from '../translate/SelectionTranslateToggle';

interface GrammarVocabHubScreenProps {
  onBackHome: () => void;
  initialTab?: GrammarVocabTabId;
}

const LEVEL_TABS: { id: GrammarVocabTabId; label: string; shortDesc: string }[] = [
  {
    id: 'generator',
    label: 'Übungs-Generator (A1–C2)',
    shortDesc: 'Aufgaben-Baukasten alle Stufen',
  },
  { id: 'A1', label: 'A1 (Grundlagen)', shortDesc: 'Artikel, Nominativ & Akkusativ' },
  { id: 'A2', label: 'A2 (Aufbau)', shortDesc: 'Perfekt & Wechselpräpositionen' },
  { id: 'B1', label: 'B1 (Mittelstufe)', shortDesc: 'Nebensätze & Passiv' },
  { id: 'B2', label: 'B2 (Prüfungsniveau)', shortDesc: 'Nomen-Verb & Präpositionen (2 Themen)' },
  {
    id: 'vocab',
    label: 'Thematischer Wortschatz',
    shortDesc: '4 druckbare A4-Vokabellisten',
  },
];

export const GrammarVocabHubScreen: React.FC<GrammarVocabHubScreenProps> = ({
  onBackHome,
  initialTab = 'generator',
}) => {
  const [activeTab, setActiveTab] = useState<GrammarVocabTabId>(initialTab);
  const [selectedB2TopicId, setSelectedB2TopicId] = useState<string>(
    'b2-nomen-verb-verbindungen'
  );

  // Print target state synchronized to the hidden A4 print sheet
  const [printMode, setPrintMode] = useState<GrammarPrintMode>('worksheet');
  const [printTopic, setPrintTopic] = useState<GrammarWorksheetTopic>(
    GRAMMAR_WORKSHEET_TOPICS[0]
  );
  const [printVocabList, setPrintVocabList] = useState<ThematicVocabList>(
    THEMATIC_VOCAB_LISTS[0]
  );

  // Enable clean DIN A4 print styling whenever this workspace is open
  useEffect(() => {
    document.body.classList.add('gg-printing-worksheet');
    return () => {
      document.body.classList.remove('gg-printing-worksheet');
    };
  }, []);

  const topicsForActiveLevel = useMemo(() => {
    if (activeTab === 'vocab' || activeTab === 'generator') return [];
    return GRAMMAR_WORKSHEET_TOPICS.filter((t) => t.level === activeTab);
  }, [activeTab]);

  const activeTopic = useMemo(() => {
    if (activeTab === 'vocab' || activeTab === 'generator') return GRAMMAR_WORKSHEET_TOPICS[0];
    if (activeTab === 'B2') {
      return (
        topicsForActiveLevel.find((t) => t.id === selectedB2TopicId) ??
        topicsForActiveLevel[0]
      );
    }
    return topicsForActiveLevel[0] ?? GRAMMAR_WORKSHEET_TOPICS[0];
  }, [activeTab, topicsForActiveLevel, selectedB2TopicId]);

  // Keep default Ctrl+P synced with whichever fixed topic/tab the student is viewing
  useEffect(() => {
    if (activeTab === 'vocab') {
      setPrintMode('vocab');
    } else if (activeTab !== 'generator') {
      setPrintTopic(activeTopic);
      setPrintMode('worksheet');
    }
  }, [activeTab, activeTopic]);

  const handleGeneratedTopicChange = useCallback((topic: GrammarWorksheetTopic) => {
    setPrintTopic(topic);
    setPrintMode('worksheet');
  }, []);

  const triggerA4Print = (
    mode: GrammarPrintMode,
    topicObj?: GrammarWorksheetTopic,
    vocabObj?: ThematicVocabList
  ) => {
    setPrintMode(mode);
    if (topicObj) setPrintTopic(topicObj);
    if (vocabObj) setPrintVocabList(vocabObj);

    // Wait two frames so React commits the updated DIN A4 print DOM before opening print dialog
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  return (
    <div
      className="min-h-screen bg-[#F4F6FA] text-slate-900"
      data-testid="grammar-vocab-hub-screen"
    >
      {/* Interactive Web Interface (automatically hidden during @media print) */}
      <div className="gg-no-print">
        {/* Top Brand Banner */}
        <header className="bg-[#0B1426] text-white border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-testid="grammar-back-home-btn"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/15 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-amber-300" />
                Zurück zu GoGermany
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <SelectionTranslateToggle
                  variant="dark"
                  testId="grammar-selection-translate-toggle-btn"
                />
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-200">
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  DIN A4 Schüler-Arbeitsblatt &amp; Lehrer-Lösungsblatt (A1–C2)
                </span>
              </div>
            </div>

            <div className="space-y-1.5 max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
                GoGermany.eu · Übungs-Generator, Aufgaben-Baukasten &amp; Druckbare A4-Arbeitsblätter
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Grammatik &amp; Wortschatz (A1–C2)
              </h1>
              <p
                dir="rtl"
                lang="ar"
                className="text-left text-sm sm:text-base font-bold text-amber-200"
              >
                القواعد والمفردات التفاعلية ومولّد التمارين لجميع المستويات (A1–C2) مع أوراق عمل جاهزة للطباعة بصيغة PDF
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Generieren Sie maßgeschneiderte Übungen von A1 bis C2 im Aufgaben-Baukasten, trainieren Sie die festen Themenblätter mit sofortiger Korrektur oder drucken Sie Schüler-Arbeitsblätter und separate Lehrer-Lösungsblätter sauber im DIN-A4-Format aus.
              </p>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8 pb-28 space-y-6">
          {/* Level, Generator & Vocabulary Tabs */}
          <nav
            role="tablist"
            aria-label="Grammatik-Niveaus, Übungs-Generator und Wortschatz"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5"
          >
            {LEVEL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon =
                tab.id === 'generator'
                  ? SlidersHorizontal
                  : tab.id === 'vocab'
                    ? BookText
                    : tab.id === 'B2'
                      ? FileSpreadsheet
                      : BookOpen;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  data-testid={`grammar-tab-${tab.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-2xl border p-3.5 text-left cursor-pointer flex items-start gap-2.5 ${
                    isActive
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-sm'
                      : tab.id === 'generator'
                        ? 'border-amber-300 bg-amber-50/70 text-[#0B1426] hover:border-amber-400 hover:bg-amber-50'
                        : 'border-slate-200 bg-white text-[#0B1426] hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isActive ? 'text-amber-300' : 'text-[#C81E1E]'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-extrabold leading-snug">
                      {tab.label}
                    </p>
                    <p
                      className={`text-[11px] mt-0.5 leading-snug ${
                        isActive ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tab.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* B2 Topic Sub-Switcher (Thema 4 & Thema 5) */}
          {activeTab === 'B2' && topicsForActiveLevel.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2"
              role="group"
              aria-label="B2 Grammatikthemen auswählen"
            >
              {topicsForActiveLevel.map((t) => {
                const isSelected = activeTopic.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    data-testid={`b2-topic-switch-${t.id}`}
                    onClick={() => setSelectedB2TopicId(t.id)}
                    className={`flex-1 min-w-[220px] rounded-xl px-4 py-2.5 text-left text-xs sm:text-sm font-extrabold cursor-pointer ${
                      isSelected
                        ? 'bg-[#C81E1E] text-white'
                        : 'bg-[#F8FAFC] text-[#0B1426] hover:bg-slate-100'
                    }`}
                  >
                    Thema {t.topicNumber}: {t.title}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active View */}
          {activeTab === 'generator' ? (
            <ExerciseGeneratorBuilder
              onPrintWorksheet={(t) => triggerA4Print('worksheet', t)}
              onPrintSolutions={(t) => triggerA4Print('solutions', t)}
              onGeneratedTopicChange={handleGeneratedTopicChange}
            />
          ) : activeTab === 'vocab' ? (
            <ThematicVocabSection
              onPrintVocabList={(list) => triggerA4Print('vocab', undefined, list)}
            />
          ) : (
            <GrammarTopicWorksheetCard
              key={activeTopic.id}
              topic={activeTopic}
              onPrintWorksheet={(t) => triggerA4Print('worksheet', t)}
              onPrintSolutions={(t) => triggerA4Print('solutions', t)}
            />
          )}
        </main>
      </div>

      {/* Dedicated Black-and-White Friendly DIN A4 Print Sheet (shown ONLY on @media print) */}
      <WorksheetPrintSheet
        mode={printMode}
        topic={printTopic}
        vocabList={printVocabList}
      />
    </div>
  );
};

