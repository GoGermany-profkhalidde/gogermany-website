import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Home,
  ListTree,
  Loader2,
  Lock,
  Search,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LOGO_SRC } from '../BrandLogo';
import { DOZENTEN_GRAMMAR_TOPICS } from '../../data/dozentenGrammarData';
import type { UserProfile } from '../../types/account';
import type {
  GrammarLevelFilter,
  GrammarPrintMode,
  GrammarStudioMainTab,
  GrammarTopic,
} from '../../types/dozentenGrammarStudio';
import {
  computeGrammarProgress,
  filterGrammarTopics,
  groupGrammarTopicsByCategory,
  insertUmlautAtCursor,
  loadCompletedGrammarTopics,
  saveCompletedGrammarTopics,
  stopGermanGrammarSpeech,
} from '../../utils/dozentenGrammarLogic';
import { canAccessDozentenStudio } from '../../utils/dozentenStudioLogic';
import {
  exportDailyVocabPdf,
  exportGrammarTopicPdf,
  type PdfExportResult,
} from '../../utils/dozentenPdfExporter';
import type { TelcExamPrintDocumentModel } from '../../types/telcExamPrintCenter';
import type { DailyVocabPrintMode, DailyVocabSet } from '../../types/dailyVocab';
import { DailyVocabA4PrintPortal } from './DailyVocabA4PrintPortal';
import { DailyVocabStudioView } from './DailyVocabStudioView';
import { GrammarA4PrintPortal } from './GrammarA4PrintPortal';
import { GrammarDiktateReadingView } from './GrammarDiktateReadingView';
import { GrammarExercisesHubView } from './GrammarExercisesHubView';
import { GrammarGlossarView } from './GrammarGlossarView';
import {
  getLevelBadgeClasses,
  GrammarTopicArticleView,
  type ActiveUmlautTarget,
} from './GrammarTopicArticleView';
import { GrammarVerbListsView } from './GrammarVerbListsView';
import { InfographicCardStudioView } from './InfographicCardStudioView';
import { TelcExamA4PrintPortal } from './TelcExamA4PrintPortal';
import { TelcExamPrintCenterView } from './TelcExamPrintCenterView';
import { OralExaminerView } from '../oralExaminer/OralExaminerView';
import { CourseAuthorStudioView } from './CourseAuthorStudioView';
import { LehrbuchStudioView } from './LehrbuchStudioView';
import { Lehrbuch3DViewerView } from './Lehrbuch3DViewerView';
import { GrammarAZReferenceView } from './GrammarAZReferenceView';

interface DozentenStudioScreenProps {
  currentUser: UserProfile | null;
  legacyAdminToken?: string | null;
  onBackAdmin: () => void;
  onBackHome: () => void;
}

const MAIN_TABS: Array<{ id: GrammarStudioMainTab; label: string }> = [
  { id: 'grammatik', label: '1. Deutsche Grammatik (A–Z)' },
  { id: 'verblisten', label: '2. Verblisten & Tabellen' },
  { id: 'uebungen', label: '3. Online-Übungen (A1–C1)' },
  { id: 'diktate', label: '4. Diktate, C-Test & Lesen' },
  { id: 'glossar', label: '5. Grammatik-Glossar (A–Z)' },
  { id: 'telc-druck', label: '🖨️ telc-Prüfungen drucken (A1–B2)' },
  { id: 'wortschatz-taeglich', label: '📚 Täglicher Wortschatz (15 Wörter · A1–C2)' },
  { id: 'infografik-karten', label: '🎨 Infografik-Karten (A1–C1)' },
  { id: 'ki-pruefer', label: '🎤 KI-Prüfer (Mündlich telc)' },
  { id: 'kurse-editor', label: '📘 Eigene Kurse (A1–B2)' },
  { id: 'lehrbuch', label: '📖 Lehrbuch (A1–C2)' },
  { id: 'lehrbuch-3d', label: '🧊 3D-Lehrbuch (A1–C2 · erweitert)' },
];

const LEVEL_FILTERS: Array<{ value: GrammarLevelFilter; label: string }> = [
  { value: 'ALLE', label: 'Alle' },
  { value: 'A1', label: 'A1' },
  { value: 'A2', label: 'A2' },
  { value: 'B1', label: 'B1' },
  { value: 'B2', label: 'B2' },
  { value: 'C1', label: 'C1' },
];

const UMLAUT_KEYS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] as const;

export function DozentenStudioScreen({
  currentUser,
  legacyAdminToken,
  onBackAdmin,
  onBackHome,
}: DozentenStudioScreenProps) {
  const hasAccess = canAccessDozentenStudio(currentUser);

  const [activeTab, setActiveTab] = useState<GrammarStudioMainTab>('grammatik');
  const [levelFilter, setLevelFilter] = useState<GrammarLevelFilter>('ALLE');
  const [searchQuery, setSearchQuery] = useState('');
  const [showArabic, setShowArabic] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    DOZENTEN_GRAMMAR_TOPICS[0]?.id ?? 'a1-praesens'
  );
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>(() =>
    loadCompletedGrammarTopics()
  );
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);
  const [grammarSubMode, setGrammarSubMode] = useState<'topics' | 'az-compendium'>('topics');

  const allGroups = useMemo(
    () => groupGrammarTopicsByCategory(DOZENTEN_GRAMMAR_TOPICS),
    []
  );

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    allGroups.forEach((group, idx) => {
      initial[group.category] = idx < 3;
    });
    return initial;
  });

  // Active topic for display & DIN-A4 printing
  const selectedTopic = useMemo<GrammarTopic>(() => {
    return (
      DOZENTEN_GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) ??
      DOZENTEN_GRAMMAR_TOPICS[0]
    );
  }, [selectedTopicId]);

  const [printState, setPrintState] = useState<{
    topic: GrammarTopic;
    mode: GrammarPrintMode;
  }>(() => ({
    topic: DOZENTEN_GRAMMAR_TOPICS[0],
    mode: 'exercises',
  }));
  const [telcPrintDoc, setTelcPrintDoc] = useState<TelcExamPrintDocumentModel | null>(null);
  const [dailyVocabPrintState, setDailyVocabPrintState] = useState<{
    vocabSet: DailyVocabSet | null;
    mode: DailyVocabPrintMode;
  }>({
    vocabSet: null,
    mode: 'study',
  });
  const [grammarPdfExporting, setGrammarPdfExporting] =
    useState<GrammarPrintMode | null>(null);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const activeUmlautTargetRef = useRef<ActiveUmlautTarget | null>(null);
  const printTimeoutRef = useRef<number | null>(null);
  const pdfNoticeTimeoutRef = useRef<number | null>(null);

  const filteredTopics = useMemo(
    () => filterGrammarTopics(DOZENTEN_GRAMMAR_TOPICS, levelFilter, searchQuery),
    [levelFilter, searchQuery]
  );

  const filteredGroups = useMemo(
    () => groupGrammarTopicsByCategory(filteredTopics),
    [filteredTopics]
  );

  const progress = useMemo(
    () => computeGrammarProgress(completedTopics, DOZENTEN_GRAMMAR_TOPICS.length),
    [completedTopics]
  );

  // Keep the group of the selected topic expanded when selected changes
  useEffect(() => {
    if (!selectedTopic) return;
    setExpandedGroups((prev) =>
      prev[selectedTopic.category] ? prev : { ...prev, [selectedTopic.category]: true }
    );
  }, [selectedTopic]);

  // Cleanup print class, TTS speech, and timers on unmount
  useEffect(() => {
    return () => {
      if (printTimeoutRef.current !== null) {
        window.clearTimeout(printTimeoutRef.current);
      }
      if (pdfNoticeTimeoutRef.current !== null) {
        window.clearTimeout(pdfNoticeTimeoutRef.current);
      }
      document.body.classList.remove('gg-printing-dozenten-grammar');
      document.body.classList.remove('gg-printing-dozenten-telc-exam');
      document.body.classList.remove('gg-printing-dozenten-daily-vocab');
      stopGermanGrammarSpeech();
    };
  }, []);

  const handleMarkCompleted = useCallback((topicId: string) => {
    setCompletedTopics((prev) => {
      if (prev[topicId]) return prev;
      const next = { ...prev, [topicId]: true };
      saveCompletedGrammarTopics(next);
      return next;
    });
  }, []);

  const handleSelectTopic = useCallback((topicId: string, scrollToExercises = false) => {
    stopGermanGrammarSpeech();
    setSelectedTopicId(topicId);
    setActiveTab('grammatik');
    setGrammarSubMode('topics');
    setMobileTreeOpen(false);
    window.requestAnimationFrame(() => {
      if (scrollToExercises) {
        const el = document.getElementById('sec-uebungen');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleToggleAllGroups = () => {
    const anyCollapsed = filteredGroups.some((g) => !expandedGroups[g.category]);
    setExpandedGroups((prev) => {
      const next = { ...prev };
      filteredGroups.forEach((g) => {
        next[g.category] = anyCollapsed;
      });
      return next;
    });
  };

  const handleFocusUmlautTarget = useCallback((target: ActiveUmlautTarget) => {
    activeUmlautTargetRef.current = target;
  }, []);

  const handleInsertUmlaut = useCallback((char: string) => {
    const target = activeUmlautTargetRef.current;
    if (!target || !document.contains(target.element)) return;

    const el = target.element;
    const { nextValue, nextCursor } = insertUmlautAtCursor(
      el.value,
      char,
      el.selectionStart,
      el.selectionEnd
    );
    target.applyValue(nextValue);

    window.requestAnimationFrame(() => {
      if (!document.contains(el)) return;
      el.focus();
      try {
        el.setSelectionRange(nextCursor, nextCursor);
      } catch {
        // Ignore selection range errors on unsupported inputs
      }
    });
  }, []);

  const showPdfToast = useCallback((message: string) => {
    setPdfNotice(message);
    if (pdfNoticeTimeoutRef.current !== null) {
      window.clearTimeout(pdfNoticeTimeoutRef.current);
    }
    pdfNoticeTimeoutRef.current = window.setTimeout(() => {
      setPdfNotice((curr) => (curr === message ? null : curr));
      pdfNoticeTimeoutRef.current = null;
    }, 4500);
  }, []);

  const handlePrintTopic = useCallback(
    async (topic: GrammarTopic, mode: GrammarPrintMode) => {
      setPrintState({ topic, mode });
      setGrammarPdfExporting(mode);
      try {
        const result = await exportGrammarTopicPdf(topic, mode);
        showPdfToast(
          result.method === 'pdf-download'
            ? `DIN-A4 PDF „${result.filename}“ (${result.pageCount} Seiten) heruntergeladen.`
            : `Druckansicht für „${result.filename}“ geöffnet.`
        );
      } catch (err) {
        console.error('Grammatik PDF-Export fehlgeschlagen:', err);
        showPdfToast(
          'PDF konnte nicht direkt erstellt werden — bitte erneut versuchen.'
        );
      } finally {
        setGrammarPdfExporting(null);
      }
    },
    [showPdfToast]
  );

  const handlePrintTelcExam = useCallback((doc: TelcExamPrintDocumentModel) => {
    setTelcPrintDoc(doc);

    const cleanup = () => {
      document.body.classList.remove('gg-printing-dozenten-telc-exam');
      window.removeEventListener('afterprint', cleanup);
      if (printTimeoutRef.current !== null) {
        window.clearTimeout(printTimeoutRef.current);
        printTimeoutRef.current = null;
      }
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.body.classList.remove('gg-printing-dozenten-grammar');
        document.body.classList.remove('gg-printing-dozenten-daily-vocab');
        document.body.classList.add('gg-printing-dozenten-telc-exam');
        window.addEventListener('afterprint', cleanup, { once: true });
        printTimeoutRef.current = window.setTimeout(cleanup, 3000);
        window.print();
      });
    });
  }, []);

  const handlePrintDailyVocab = useCallback(
    async (
      vocabSet: DailyVocabSet,
      mode: DailyVocabPrintMode
    ): Promise<PdfExportResult> => {
      setDailyVocabPrintState({ vocabSet, mode });
      return exportDailyVocabPdf(vocabSet, mode);
    },
    []
  );

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 mb-2">
            Zugang nur für das Dozenten-Studio
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Dieser Bereich ist exklusiv für autorisierte GoGermany-Dozenten freigeschaltet.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Zurück zur Startseite
          </button>
        </div>
      </div>
    );
  }

  const allGroupsExpanded =
    filteredGroups.length > 0 &&
    filteredGroups.every((g) => Boolean(expandedGroups[g.category]));

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 pb-24"
      data-testid="dozenten-grammar-studio"
    >
      {/* Top Sticky Header in light mein-deutschbuch.de style */}
      <header className="md:sticky md:top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        {/* Row 1: Brand + Back Nav + Arabic Toggle + Separate DIN-A4 PDF Prints */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap xl:flex-nowrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onBackAdmin}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Dozentenbereich
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Zur Startseite"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Startseite</span>
              </button>
            </div>

            <div className="h-5 w-px bg-slate-200 hidden sm:block shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany – Deutsch lernen mit Prof. Khalid"
                data-testid="dozenten-studio-top-logo"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-[#b45309] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm sm:text-[15px] font-extrabold text-slate-900 tracking-tight truncate">
                    GoGermany · Deutsche Grammatik (A1–C1)
                  </span>
                  <span className="hidden 2xl:inline-flex items-center px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-600 whitespace-nowrap">
                    Dozenten-Studio
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                  {DOZENTEN_GRAMMAR_TOPICS.length} Grammatikthemen (je 30 Übungen), 5 Verblisten, B2-C-Tests &amp; DIN-A4-PDF · gogermany.eu
                </p>
              </div>
            </div>
          </div>

          {/* Right Action Controls (Grammar tabs only; telc Print Center & Daily Vocab have their own dedicated DIN-A4 print actions) */}
          <div className="flex flex-wrap items-center gap-1.5 w-full xl:w-auto max-w-full">
            {activeTab !== 'telc-druck' &&
              activeTab !== 'wortschatz-taeglich' &&
              activeTab !== 'infografik-karten' &&
              activeTab !== 'ki-pruefer' &&
              activeTab !== 'kurse-editor' &&
              activeTab !== 'lehrbuch-3d' && (
              <>
                <button
                  type="button"
                  onClick={() => setShowArabic((prev) => !prev)}
                  aria-pressed={showArabic}
                  className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showArabic
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  🌍 Arabisch (AR){showArabic ? ': AN' : ''}
                </button>

                <button
                  type="button"
                  data-testid="grammar-header-pdf-exercises-btn"
                  disabled={grammarPdfExporting !== null}
                  onClick={() => handlePrintTopic(selectedTopic, 'exercises')}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait"
                  title={`Übungsblatt (30 Aufgaben ohne Lösungen) für „${selectedTopic.title}“ als DIN-A4 PDF herunterladen`}
                >
                  {grammarPdfExporting === 'exercises' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" aria-hidden="true" />
                      PDF wird erstellt…
                    </>
                  ) : (
                    '📝 Übungen (PDF)'
                  )}
                </button>

                <button
                  type="button"
                  data-testid="grammar-header-pdf-solutions-btn"
                  disabled={grammarPdfExporting !== null}
                  onClick={() => handlePrintTopic(selectedTopic, 'solutions')}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-emerald-700 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait"
                  title={`Separates Lösungsblatt (alle 30 Lösungen) für „${selectedTopic.title}“ als DIN-A4 PDF herunterladen`}
                >
                  {grammarPdfExporting === 'solutions' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      PDF wird erstellt…
                    </>
                  ) : (
                    '🔑 Lösungen (PDF)'
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Row 2: 5 Main Tabs + Level Filter + Realtime Search */}
        <div className="border-t border-slate-100 bg-slate-50/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex flex-wrap xl:flex-nowrap items-center justify-between gap-2 py-2">
            <nav
              role="tablist"
              aria-label="Dozenten-Studio Bereiche"
              className="flex flex-wrap items-center gap-1.5"
            >
              {MAIN_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      stopGermanGrammarSpeech();
                      setActiveTab(tab.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Level Filter + Realtime Search (Grammar tabs only; Print Center, Daily Vocab & Infographic Studio have their own configurators) */}
            {activeTab !== 'telc-druck' &&
              activeTab !== 'wortschatz-taeglich' &&
              activeTab !== 'infografik-karten' &&
              activeTab !== 'ki-pruefer' &&
              activeTab !== 'kurse-editor' &&
              activeTab !== 'lehrbuch' &&
              activeTab !== 'lehrbuch-3d' && (
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full xl:w-auto shrink-0">
                <div
                  role="group"
                  aria-label="Niveau-Filter"
                  className="inline-flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shrink-0"
                >
                  {LEVEL_FILTERS.map((lf) => {
                    const active = levelFilter === lf.value;
                    return (
                      <button
                        key={lf.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLevelFilter(lf.value)}
                        className={`px-2 py-1 rounded-md text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        {lf.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex-1 sm:flex-initial sm:w-56">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Grammatikthemen, Verben oder Begriffe durchsuchen"
                    placeholder="Thema oder Verb suchen..."
                    className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Suchfeld leeren"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Layout: Full-width for telc Print Center / Daily Vocabulary or Collapsible Left Topic Tree + Right Content Stage */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5">
        {pdfNotice &&
          activeTab !== 'wortschatz-taeglich' &&
          activeTab !== 'infografik-karten' &&
          activeTab !== 'ki-pruefer' &&
          activeTab !== 'kurse-editor' &&
          activeTab !== 'lehrbuch' &&
          activeTab !== 'lehrbuch-3d' && (
          <div
            role="status"
            data-testid="grammar-pdf-status-toast"
            className="mb-4 flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold shadow-xs"
          >
            <span>✅ {pdfNotice}</span>
            <button
              type="button"
              onClick={() => setPdfNotice(null)}
              aria-label="Hinweis schließen"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
        {activeTab === 'telc-druck' ? (
          <main className="w-full">
            <TelcExamPrintCenterView onPrintTelcExam={handlePrintTelcExam} />
          </main>
        ) : activeTab === 'wortschatz-taeglich' ? (
          <main className="w-full">
            <DailyVocabStudioView
              legacyAdminToken={legacyAdminToken}
              onPrintDailyVocab={handlePrintDailyVocab}
            />
          </main>
        ) : activeTab === 'infografik-karten' ? (
          <main className="w-full">
            <InfographicCardStudioView />
          </main>
        ) : activeTab === 'ki-pruefer' ? (
          <main className="w-full">
            <OralExaminerView currentUser={currentUser} embedded />
          </main>
        ) : activeTab === 'kurse-editor' ? (
          <main className="w-full">
            <CourseAuthorStudioView />
          </main>
        ) : activeTab === 'lehrbuch' ? (
          <main className="w-full">
            <LehrbuchStudioView />
          </main>
        ) : activeTab === 'lehrbuch-3d' ? (
          <main className="w-full">
            <Lehrbuch3DViewerView />
          </main>
        ) : (
          <>
            {/* Mobile Topic Tree Toggle */}
            <div className="lg:hidden mb-4">
              <button
                type="button"
                onClick={() => setMobileTreeOpen((prev) => !prev)}
                aria-expanded={mobileTreeOpen}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-900 shadow-xs cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ListTree className="w-4 h-4 text-red-600" aria-hidden="true" />
                  Grammatik-Themenbaum ({filteredTopics.length} / {DOZENTEN_GRAMMAR_TOPICS.length})
                </span>
                {mobileTreeOpen ? (
                  <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex flex-col lg:flex-row items-start gap-6">
              {/* Left Collapsible Topic Tree Sidebar */}
              <aside
                aria-label="Grammatik-Themenbaum"
                className={`${
                  mobileTreeOpen ? 'block' : 'hidden'
                } lg:block w-full lg:w-[300px] shrink-0 lg:sticky lg:top-[118px]`}
              >
            <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
              {/* Progress Bar Card */}
              <div className="p-4 border-b border-slate-200 bg-slate-50/70">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                    Lernfortschritt
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                    {progress.done} / {progress.total} ({progress.percent}%)
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full bg-slate-200 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Grammatik-Lernfortschritt"
                >
                  <div
                    className="h-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                    {filteredTopics.length} Themen angezeigt
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleAllGroups}
                    className="text-[11px] font-bold text-red-700 hover:text-red-800 underline underline-offset-2 cursor-pointer"
                  >
                    {allGroupsExpanded ? 'Alle schließen' : 'Alle öffnen'}
                  </button>
                </div>
              </div>

              {/* Scrollable Accordion Topic Tree */}
              <div className="max-h-[calc(100vh-260px)] overflow-y-auto divide-y divide-slate-100">
                {filteredGroups.length === 0 ? (
                  <div className="p-5 text-center text-xs text-slate-500">
                    Keine Themen für diesen Filter gefunden.
                  </div>
                ) : (
                  filteredGroups.map((group) => {
                    const isOpen =
                      searchQuery.trim().length > 0 ||
                      levelFilter !== 'ALLE' ||
                      Boolean(expandedGroups[group.category]);
                    return (
                      <div key={group.category}>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedGroups((prev) => ({
                              ...prev,
                              [group.category]: !prev[group.category],
                            }))
                          }
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="text-xs font-extrabold text-slate-900 leading-snug">
                            {group.category}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                              {group.topics.length}
                            </span>
                            {isOpen ? (
                              <ChevronDown
                                className="w-3.5 h-3.5 text-slate-400"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronRight
                                className="w-3.5 h-3.5 text-slate-400"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <ul className="pb-2 px-2 space-y-0.5">
                            {group.topics.map((topic) => {
                              const isSelected =
                                activeTab === 'grammatik' && topic.id === selectedTopic.id;
                              const done = Boolean(completedTopics[topic.id]);
                              return (
                                <li key={topic.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleSelectTopic(topic.id)}
                                    aria-current={isSelected ? 'page' : undefined}
                                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                                      isSelected
                                        ? 'bg-red-50 text-red-700 font-extrabold border border-red-200'
                                        : 'text-slate-700 hover:bg-slate-100 font-medium border border-transparent'
                                    }`}
                                  >
                                    <span className="truncate">{topic.title}</span>
                                    <span className="inline-flex items-center gap-1 shrink-0">
                                      {done && (
                                        <CheckCircle2
                                          className="w-3.5 h-3.5 text-emerald-600"
                                          aria-label="Abgeschlossen"
                                        />
                                      )}
                                      <span
                                        className={`px-1.5 py-0.2 rounded border text-[10px] font-extrabold ${getLevelBadgeClasses(
                                          topic.level
                                        )}`}
                                      >
                                        {topic.level}
                                      </span>
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </aside>

          {/* Right Main Stage */}
          <main className="flex-1 min-w-0 w-full">
            {activeTab === 'grammatik' && (
              <div className="space-y-4">
                <div
                  role="tablist"
                  aria-label="Grammatik-Ansicht wählen"
                  className="bg-white border border-slate-200 rounded-xl p-1.5 flex flex-wrap items-center justify-between gap-2 shadow-xs"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={grammarSubMode === 'topics'}
                      onClick={() => setGrammarSubMode('topics')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        grammarSubMode === 'topics'
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      📚 Grammatik-Themen ({DOZENTEN_GRAMMAR_TOPICS.length} · je 30 Übungen)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      data-testid="grammar-az-compendium-subtab"
                      aria-selected={grammarSubMode === 'az-compendium'}
                      onClick={() => setGrammarSubMode('az-compendium')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        grammarSubMode === 'az-compendium'
                          ? 'bg-red-600 text-white shadow-xs'
                          : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      ✨ Grammatik-Kompendium A–Z (Erweitert · A1–C2 · DE/AR/Darija)
                    </button>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 px-2 hidden sm:inline">
                    PK · Bestandsschutz aktiv
                  </span>
                </div>

                {grammarSubMode === 'az-compendium' ? (
                  <GrammarAZReferenceView
                    searchQuery={searchQuery}
                    externalLevelFilter={levelFilter}
                  />
                ) : (
                  <GrammarTopicArticleView
                    topic={selectedTopic}
                    showArabic={showArabic}
                    isCompleted={Boolean(completedTopics[selectedTopic.id])}
                    onMarkCompleted={handleMarkCompleted}
                    onPrintTopic={handlePrintTopic}
                    pdfExportingMode={grammarPdfExporting}
                    onFocusUmlautTarget={handleFocusUmlautTarget}
                  />
                )}
              </div>
            )}

            {activeTab === 'verblisten' && (
              <GrammarVerbListsView searchQuery={searchQuery} />
            )}

            {activeTab === 'uebungen' && (
              <GrammarExercisesHubView
                topics={filteredTopics}
                currentTopicId={selectedTopic.id}
                completedTopics={completedTopics}
                onJumpToTopicExercises={(topicId) => handleSelectTopic(topicId, true)}
              />
            )}

            {activeTab === 'diktate' && (
              <GrammarDiktateReadingView
                showArabic={showArabic}
                onFocusUmlautTarget={handleFocusUmlautTarget}
              />
            )}

            {activeTab === 'glossar' && (
              <GrammarGlossarView
                searchQuery={searchQuery}
                showArabic={showArabic}
              />
            )}
          </main>
        </div>
          </>
        )}
      </div>

      {/* Floating Bottom-Right German Umlaut Bar (Grammar tabs) */}
      {activeTab !== 'telc-druck' &&
        activeTab !== 'wortschatz-taeglich' &&
        activeTab !== 'infografik-karten' &&
        activeTab !== 'ki-pruefer' &&
        activeTab !== 'kurse-editor' &&
        activeTab !== 'lehrbuch' &&
        activeTab !== 'lehrbuch-3d' && (
        <div
          role="toolbar"
          aria-label="Deutsche Sonderzeichen einfügen"
          data-testid="floating-umlaut-bar"
          className="fixed bottom-3 right-3 z-40 bg-white/95 backdrop-blur-xs border border-slate-300 shadow-md rounded-xl px-2 py-1.5 flex items-center gap-1"
        >
          <span className="hidden sm:inline text-[11px] font-bold text-slate-500 px-1 whitespace-nowrap">
            Umlaute:
          </span>
          {UMLAUT_KEYS.map((ch) => (
            <button
              key={ch}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleInsertUmlaut(ch)}
              aria-label={`Zeichen ${ch} einfügen`}
              className="w-7 h-7 rounded-md border border-slate-300 bg-slate-50 hover:bg-red-600 hover:border-red-600 hover:text-white text-slate-900 text-xs font-extrabold flex items-center justify-center transition-colors cursor-pointer"
            >
              {ch}
            </button>
          ))}
        </div>
      )}

      {/* Separate DIN-A4 Print Sheet Portal (Grammar 30 Tasks) */}
      <GrammarA4PrintPortal topic={printState.topic} mode={printState.mode} />

      {/* Separate DIN-A4 Print Sheet Portal (telc A1-B2 Exam & Teacher Solution Sheet + Oral Checklist) */}
      <TelcExamA4PrintPortal doc={telcPrintDoc} />

      {/* Separate DIN-A4 Print Sheet Portal (Täglicher Wortschatz: Lernblatt & Übungsblatt + Lösungsblatt) */}
      <DailyVocabA4PrintPortal
        vocabSet={dailyVocabPrintState.vocabSet}
        mode={dailyVocabPrintState.mode}
      />
    </div>
  );
}
