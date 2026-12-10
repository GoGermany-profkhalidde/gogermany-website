import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  MessageCircle,
  Printer,
  Save,
  Search,
  Sparkles,
  Table2,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DOZENTEN_LEVELS } from '../../data/dozentenStudioCatalog';
import type { UserProfile } from '../../types/account';
import type {
  DozentenExamPaper,
  ExamGenerationProgress,
  ExamInstitute,
} from '../../types/dozentenExam';
import type {
  DozentenExerciseCount,
  DozentenExerciseType,
  DozentenGenerateRequest,
  DozentenLevel,
  DozentenSheetCount,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenVerbListId,
} from '../../types/dozentenStudio';
import {
  deleteLocalDozentenExam,
  exportDozentenExamsBackupToFile,
  importDozentenExamsBackupFromJson,
  loadLocalDozentenExams,
  printDozentenExamA4,
  requestGenerateDozentenExamChunked,
  upsertLocalDozentenExam,
} from '../../utils/dozentenExamStorage';
import { canAccessDozentenStudio } from '../../utils/dozentenStudioLogic';
import {
  deleteDozentenLesson,
  exportDozentenBackupToFile,
  importDozentenBackupFromJson,
  listSavedDozentenLessons,
  printDozentenLessonA4,
  requestGenerateDozentenLesson,
  saveDozentenLesson,
  upsertLocalDozentenLesson,
} from '../../utils/dozentenStudioStorage';
import {
  fetchWelcomeVideoUrl,
  loadCachedWelcomeVideoUrl,
  parseWelcomeVideoUrl,
  saveWelcomeVideoUrl,
} from '../../utils/welcomeVideoService';
import { DozentenExamSidebar } from './DozentenExamSidebar';
import { DozentenExamViewer } from './DozentenExamViewer';
import { DozentenLessonViewer } from './DozentenLessonViewer';
import { DozentenMuendlichT23Panel } from './DozentenMuendlichT23Panel';
import { DozentenPresentationModal } from './DozentenPresentationModal';
import { DozentenTopicPicker } from './DozentenTopicPicker';
import { DozentenVerbListsPanel } from './DozentenVerbListsPanel';
import { DozentenWelcomePopupEditor } from './DozentenWelcomePopupEditor';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import { WorksheetPrintPreviewModal } from '../admin/WorksheetPrintPreviewModal';
import type { StudioWorksheetExercise } from '../../types/worksheetPrint';
import {
  A1_INTENSIVE_WORKSHEET_TEMPLATE,
  convertDozentenLessonToWorksheet,
} from '../../utils/worksheetPrintEngine';

interface DozentenStudioScreenProps {
  currentUser: UserProfile | null;
  legacyAdminToken?: string | null;
  onBackAdmin: () => void;
  onBackHome: () => void;
}

type StudioTab = 'generator' | 'verblists' | 'muendlich-t23' | 'saved';
type StudioMode = 'grammar' | 'exam';

export function DozentenStudioScreen({
  currentUser,
  legacyAdminToken,
  onBackAdmin,
  onBackHome,
}: DozentenStudioScreenProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('generator');
  const [studioMode, setStudioMode] = useState<StudioMode>('grammar');
  const [activeVerbListId, setActiveVerbListId] = useState<DozentenVerbListId>('starke-verben');

  // Generator configuration state
  const [selectedTopic, setSelectedTopic] = useState('Modalverben');
  const [selectedCategoryLabel, setSelectedCategoryLabel] = useState('Grammatik · Verben');
  const [level, setLevel] = useState<DozentenLevel>('A2');
  const [focusTense, setFocusTense] = useState<string>('Alle Formen (Standard)');
  const [supportLang, setSupportLang] = useState<DozentenSupportLang>('de');
  const [includeLesson, setIncludeLesson] = useState(true);
  const [includeExercises, setIncludeExercises] = useState(true);
  const [includeSolutions, setIncludeSolutions] = useState(true);
  const [sheetCount, setSheetCount] = useState<DozentenSheetCount>(2);
  const [exerciseCount, setExerciseCount] = useState<DozentenExerciseCount>(50);
  const [exerciseMode, setExerciseMode] = useState<'mixed' | 'selected'>('selected');
  const [exerciseTypes, setExerciseTypes] = useState<DozentenExerciseType[]>(['lueckentext']);
  const [customNotes, setCustomNotes] = useState('');
  const [selectedListItems, setSelectedListItems] = useState<string[]>([]);

  // Active lesson & library state
  const [activeLesson, setActiveLesson] = useState<DozentenStudioLesson | null>(null);
  const [savedLessons, setSavedLessons] = useState<DozentenStudioLesson[]>([]);
  const [savedSearch, setSavedSearch] = useState('');
  const [savedLevelFilter, setSavedLevelFilter] = useState<DozentenLevel | 'ALL'>('ALL');

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);
  const [backupStatusMessage, setBackupStatusMessage] = useState<string | null>(null);
  const [showPresentation, setShowPresentation] = useState(false);
  const [personalPrintExercise, setPersonalPrintExercise] =
    useState<StudioWorksheetExercise | null>(null);
  const savedTabImportRef = useRef<HTMLInputElement | null>(null);

  // Prüfungs-Generator (telc · Goethe · ÖSD) state
  const [examInstitute, setExamInstitute] = useState<ExamInstitute>('telc Deutsch');
  const [examLevel, setExamLevel] = useState<DozentenLevel>('B2');
  const [examTitle, setExamTitle] = useState<string>('Arbeit & Beruf');
  const [examSourceText, setExamSourceText] = useState<string>('');
  const [activeExam, setActiveExam] = useState<DozentenExamPaper | null>(null);
  const [savedExams, setSavedExams] = useState<DozentenExamPaper[]>([]);
  const [isGeneratingExam, setIsGeneratingExam] = useState(false);
  const [examProgress, setExamProgress] = useState<ExamGenerationProgress | null>(null);
  const [examSaveStatus, setExamSaveStatus] = useState<string | null>(null);
  const [examBackupStatus, setExamBackupStatus] = useState<string | null>(null);

  // Startseite · Willkommens-Video-Link (YouTube / MP4)
  const [welcomeVideoInput, setWelcomeVideoInput] = useState<string>(() =>
    loadCachedWelcomeVideoUrl()
  );
  const [savingWelcomeVideo, setSavingWelcomeVideo] = useState(false);
  const [welcomeVideoNotice, setWelcomeVideoNotice] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const authorized = canAccessDozentenStudio(currentUser);

  useEffect(() => {
    if (!authorized) return;
    let active = true;
    listSavedDozentenLessons().then((items) => {
      if (active) setSavedLessons(items);
    });
    setSavedExams(loadLocalDozentenExams());
    void fetchWelcomeVideoUrl(true).then((url) => {
      if (active) setWelcomeVideoInput(url);
    });
    return () => {
      active = false;
    };
  }, [authorized]);

  const isActiveLessonSaved = useMemo(
    () => Boolean(activeLesson && savedLessons.some((item) => item.id === activeLesson.id)),
    [activeLesson, savedLessons]
  );

  const filteredSavedLessons = useMemo(() => {
    const q = savedSearch.trim().toLowerCase();
    return savedLessons.filter((item) => {
      if (savedLevelFilter !== 'ALL' && item.level !== savedLevelFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [savedLessons, savedSearch, savedLevelFilter]);

  // Strict defense-in-depth UI guard
  if (!authorized) {
    return null;
  }

  const handleToggleExerciseType = (type: DozentenExerciseType) => {
    setExerciseTypes((prev) => {
      if (prev.includes(type)) {
        return prev.length > 1 ? prev.filter((item) => item !== type) : prev;
      }
      return [...prev, type];
    });
  };

  const handleChangeSheetCount = (nextSheets: DozentenSheetCount) => {
    setSheetCount(nextSheets);
    setExerciseCount((nextSheets * 25) as DozentenExerciseCount);
  };

  const handleGenerate = async (override?: Partial<DozentenGenerateRequest>) => {
    setErrorMessage(null);
    setSaveStatusMessage(null);
    setIsGenerating(true);

    const effectiveSheets = override?.sheetCount ?? sheetCount;
    const requestPayload: DozentenGenerateRequest = {
      topic: override?.topic ?? selectedTopic,
      categoryLabel: override?.categoryLabel ?? selectedCategoryLabel,
      level: override?.level ?? level,
      focusTense: override?.focusTense ?? focusTense,
      supportLang: override?.supportLang ?? supportLang,
      includeLesson: override?.includeLesson ?? includeLesson,
      includeExercises: override?.includeExercises ?? includeExercises,
      includeSolutions: override?.includeSolutions ?? includeSolutions,
      sheetCount: effectiveSheets,
      exerciseCount:
        override?.exerciseCount ?? ((effectiveSheets * 25) as DozentenExerciseCount),
      exerciseMode: override?.exerciseMode ?? exerciseMode,
      exerciseTypes: override?.exerciseTypes ?? exerciseTypes,
      customNotes: override?.customNotes ?? customNotes,
      selectedListItems: override?.selectedListItems ?? selectedListItems,
    };

    try {
      const lesson = await requestGenerateDozentenLesson(requestPayload, legacyAdminToken);
      setActiveLesson(lesson);
      setActiveTab('generator');
      // Auto-save every generated course immediately (LocalStorage + Firestore when authenticated)
      const { lesson: persisted, savedToCloud } = await saveDozentenLesson(lesson, true);
      setActiveLesson(persisted);
      setSavedLessons((prev) => [persisted, ...prev.filter((item) => item.id !== persisted.id)]);
      setSaveStatusMessage(
        savedToCloud
          ? 'Automatisch in „Gespeicherte Kurse“ (LocalStorage & Cloud) gesichert.'
          : 'Automatisch in „Gespeicherte Kurse“ (LocalStorage) gesichert.'
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Die Lektion konnte gerade nicht generiert werden.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateFromVerbList = (payload: {
    topic: string;
    categoryLabel: string;
    items: string[];
    level?: DozentenLevel;
  }) => {
    const nextLevel = payload.level ?? level;
    setSelectedTopic(payload.topic);
    setSelectedCategoryLabel(payload.categoryLabel);
    setSelectedListItems(payload.items);
    if (payload.level) setLevel(payload.level);
    setActiveTab('generator');
    void handleGenerate({
      topic: payload.topic,
      categoryLabel: payload.categoryLabel,
      level: nextLevel,
      selectedListItems: payload.items,
    });
  };

  const handleUpdateActiveLesson = (updated: DozentenStudioLesson) => {
    setActiveLesson(updated);
    upsertLocalDozentenLesson(updated);
    setSavedLessons((prev) => [updated, ...prev.filter((item) => item.id !== updated.id)]);
  };

  const handleSaveActiveLesson = async () => {
    if (!activeLesson) return;
    setIsSaving(true);
    setSaveStatusMessage(null);
    try {
      const isNew = !savedLessons.some((l) => l.id === activeLesson.id);
      const { lesson, savedToCloud } = await saveDozentenLesson(activeLesson, isNew);
      setActiveLesson(lesson);
      setSavedLessons((prev) => [lesson, ...prev.filter((item) => item.id !== lesson.id)]);
      setSaveStatusMessage(
        savedToCloud
          ? 'In „Gespeicherte Kurse“ und in der Cloud gespeichert.'
          : 'Lokal in „Gespeicherte Kurse“ gespeichert.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSaved = async (lessonId: string) => {
    await deleteDozentenLesson(lessonId);
    setSavedLessons((prev) => prev.filter((item) => item.id !== lessonId));
    if (activeLesson?.id === lessonId) {
      setActiveLesson(null);
    }
  };

  const handleExportBackup = () => {
    if (savedLessons.length === 0) return;
    exportDozentenBackupToFile(savedLessons);
    setBackupStatusMessage(
      `JSON-Backup mit ${savedLessons.length} ${savedLessons.length === 1 ? 'Kurs' : 'Kursen'} heruntergeladen.`
    );
  };

  const handleImportBackup = async (file: File) => {
    setBackupStatusMessage(null);
    setErrorMessage(null);
    try {
      const rawText = await file.text();
      const { importedCount, lessons } = importDozentenBackupFromJson(rawText);
      setSavedLessons(lessons);
      if (lessons[0] && !activeLesson) {
        setActiveLesson(lessons[0]);
      }
      setBackupStatusMessage(
        `${importedCount} ${importedCount === 1 ? 'Kurs' : 'Kurse'} erfolgreich aus JSON importiert.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Die JSON-Backup-Datei konnte nicht eingelesen werden.'
      );
    }
  };

  // ===== PRÜFUNGS-GENERATOR HANDLERS (3-STEP CHUNKED GENERATION) =====
  const handleGenerateExam = async () => {
    setErrorMessage(null);
    setExamSaveStatus(null);
    setActiveExam(null);
    setIsGeneratingExam(true);
    setExamProgress({
      currentStep: 1,
      totalSteps: 3,
      completedSteps: [],
      percent: 12,
      label: 'Schritt 1/3: Teil 1 – Leseverstehen wird generiert...',
      sublabel: 'Globalverstehen, Zeitungsartikel & Anzeigen (ca. 5 Sek.)',
    });

    try {
      const completeExam = await requestGenerateDozentenExamChunked(
        {
          institute: examInstitute,
          level: examLevel,
          title: examTitle.trim(),
          sourceText: examSourceText.trim() || undefined,
        },
        legacyAdminToken,
        {
          onProgress: (progress) => {
            setExamProgress(progress);
          },
          onPartialExam: (partialExam, completedStep) => {
            // Step 1 immediately displays Leseverstehen while Step 2 & 3 continue in background
            setActiveExam(partialExam);
            if (completedStep === 3) {
              const updatedList = upsertLocalDozentenExam(partialExam);
              setSavedExams(updatedList);
            }
          },
        }
      );

      setActiveExam(completeExam);
      const updatedList = upsertLocalDozentenExam(completeExam);
      setSavedExams(updatedList);
      setExamSaveStatus(
        'Alle 3 Schritte abgeschlossen · Automatisch in „Gespeicherte Prüfungen“ (LocalStorage) gesichert.'
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Die Prüfung konnte gerade nicht generiert werden.'
      );
    } finally {
      setIsGeneratingExam(false);
      setExamProgress(null);
    }
  };

  const handleDeleteSavedExam = (examId: string) => {
    const next = deleteLocalDozentenExam(examId);
    setSavedExams(next);
    if (activeExam?.id === examId) {
      setActiveExam(null);
    }
  };

  const handleExportExamsBackup = () => {
    if (savedExams.length === 0) return;
    exportDozentenExamsBackupToFile(savedExams);
    setExamBackupStatus(
      `JSON-Backup mit ${savedExams.length} ${savedExams.length === 1 ? 'Prüfung' : 'Prüfungen'} heruntergeladen.`
    );
  };

  const handleImportExamsBackup = async (file: File) => {
    setExamBackupStatus(null);
    setErrorMessage(null);
    try {
      const rawText = await file.text();
      const { importedCount, exams } = importDozentenExamsBackupFromJson(rawText);
      setSavedExams(exams);
      if (exams[0] && !activeExam) {
        setActiveExam(exams[0]);
      }
      setExamBackupStatus(
        `${importedCount} ${importedCount === 1 ? 'Prüfung' : 'Prüfungen'} erfolgreich aus JSON importiert.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Die Prüfungs-Backup-Datei konnte nicht eingelesen werden.'
      );
    }
  };

  const parsedWelcomeVideoPreview = parseWelcomeVideoUrl(welcomeVideoInput);

  const handleSaveWelcomeVideo = async (nextUrlOverride?: string) => {
    const targetValue = nextUrlOverride !== undefined ? nextUrlOverride : welcomeVideoInput;
    setSavingWelcomeVideo(true);
    setWelcomeVideoNotice(null);
    try {
      const { videoUrl, savedToCloud } = await saveWelcomeVideoUrl(targetValue);
      setWelcomeVideoInput(videoUrl);
      setWelcomeVideoNotice({
        type: 'ok',
        text: videoUrl
          ? savedToCloud
            ? 'Begrüßungsvideo gespeichert und auf der Startseite aktiv.'
            : 'Begrüßungsvideo lokal gespeichert (Cloud pausiert).'
          : savedToCloud
            ? 'Video-Link entfernt – der Video-Button auf der Startseite ist ausgeblendet.'
            : 'Video-Link lokal entfernt.',
      });
    } catch (err) {
      setWelcomeVideoNotice({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Der Video-Link konnte nicht gespeichert werden.',
      });
    } finally {
      setSavingWelcomeVideo(false);
    }
  };

  return (
    <div
      data-testid="dozenten-studio-screen"
      className="min-h-screen bg-[#F8FAFC] text-slate-900"
    >
      {/* Top Admin-Only Studio Header */}
      <header className="print:hidden sticky top-0 z-30 border-b border-white/10 bg-[#0F1B33] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0B1426]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm sm:text-base font-extrabold tracking-tight text-white">
                  🎓 Dozenten-Studio
                </h1>
                <span className="hidden text-xs text-slate-300 sm:inline">
                  · Lektions- &amp; Übungs-Generator
                </span>
              </div>
              <div className="text-[11px] text-slate-300">
                Exklusiv für Prof. Khalid Admin · GoGermany (gogermany.eu)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="dozenten-personal-a4-template-btn"
              onClick={() =>
                setPersonalPrintExercise(
                  activeLesson
                    ? convertDozentenLessonToWorksheet(activeLesson)
                    : A1_INTENSIVE_WORKSHEET_TEMPLATE
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3 py-1.5 text-xs font-extrabold text-white transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>🖨️ Arbeitsblatt drucken / PDF (25 Übungen)</span>
            </button>
            <button
              type="button"
              onClick={onBackAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin-Bereich</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap cursor-pointer"
            >
              <span>Startseite</span>
            </button>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="border-t border-white/10 bg-[#0B1426]">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6">
            <button
              type="button"
              data-testid="dozenten-tab-generator"
              onClick={() => setActiveTab('generator')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'generator'
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lektions- &amp; Übungs-Generator</span>
            </button>

            <button
              type="button"
              data-testid="dozenten-tab-verblists"
              onClick={() => setActiveTab('verblists')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'verblists'
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Verb- &amp; Strukturlisten (Kat. B)</span>
            </button>

            <button
              type="button"
              data-testid="dozenten-tab-muendlich-t23"
              onClick={() => setActiveTab('muendlich-t23')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'muendlich-t23'
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                🗣️ Mündlich T2 &amp; T3 ({TELC_B2_MUENDLICH_T23_ALL_TOPICS.length} Sets)
              </span>
            </button>

            <button
              type="button"
              data-testid="dozenten-tab-saved"
              onClick={() => setActiveTab('saved')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-[#FBBF24] text-[#0B1426]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Gespeicherte Kurse / Prüfungen ({savedLessons.length + savedExams.length})
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Startseite: Willkommens-Video-Link (YouTube / MP4) */}
        <section
          data-testid="dozenten-welcome-video-card"
          aria-label="Willkommens-Video-Link für die Startseite"
          className="print:hidden mb-5 rounded-xl border border-amber-200 bg-white px-4 py-3.5 shadow-xs"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F1B33] text-[#FBBF24]">
                <Video className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <label
                  htmlFor="dozenten-welcome-video-url"
                  className="block text-xs sm:text-sm font-extrabold text-[#0F1B33]"
                >
                  Willkommens-Video-Link (YouTube / MP4)
                </label>
                <p className="text-[11px] sm:text-xs text-slate-600">
                  Wird auf der Startseite automatisch als Button „Begrüßungsvideo von Prof. Khalid
                  ansehen“ angezeigt. Leer lassen zum Ausblenden.
                  {parsedWelcomeVideoPreview && (
                    <span className="ml-1.5 font-bold text-emerald-700">
                      · {parsedWelcomeVideoPreview.labelDe} erkannt
                    </span>
                  )}
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSaveWelcomeVideo();
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 lg:w-[540px] shrink-0"
            >
              <input
                id="dozenten-welcome-video-url"
                data-testid="dozenten-welcome-video-input"
                type="url"
                value={welcomeVideoInput}
                onChange={(e) => {
                  setWelcomeVideoInput(e.target.value);
                  if (welcomeVideoNotice) setWelcomeVideoNotice(null);
                }}
                maxLength={600}
                placeholder="https://www.youtube.com/watch?v=... oder https://.../video.mp4"
                className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="submit"
                  data-testid="dozenten-welcome-video-save-btn"
                  disabled={savingWelcomeVideo}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192B4D] disabled:opacity-50 px-3.5 py-2 text-xs font-extrabold text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>{savingWelcomeVideo ? 'Speichert…' : 'Speichern'}</span>
                </button>
                {welcomeVideoInput.trim().length > 0 && (
                  <button
                    type="button"
                    data-testid="dozenten-welcome-video-clear-btn"
                    disabled={savingWelcomeVideo}
                    onClick={() => void handleSaveWelcomeVideo('')}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 disabled:opacity-50 px-3 py-2 text-xs font-bold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Entfernen
                  </button>
                )}
              </div>
            </form>
          </div>

          {welcomeVideoNotice && (
            <div
              role="status"
              data-testid="dozenten-welcome-video-notice"
              className={`mt-2.5 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                welcomeVideoNotice.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {welcomeVideoNotice.type === 'ok' && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{welcomeVideoNotice.text}</span>
            </div>
          )}
        </section>

        {/* Startseite: Willkommens-Nachricht für neue Schüler bearbeiten */}
        <DozentenWelcomePopupEditor authorized={authorized} />

        {errorMessage && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800"
          >
            {errorMessage}
          </div>
        )}

        {/* TAB 1: GENERATOR & INTERACTIVE WORKSPACE (MODE A: GRAMMATIK | MODE B: PRÜFUNGEN) */}
        {activeTab === 'generator' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start print:block">
            <div className="print:hidden lg:col-span-5 xl:col-span-4 space-y-4">
              {/* 2-MODE SWITCHER AT THE VERY TOP OF THE LEFT CONTROL SIDEBAR */}
              <div
                role="tablist"
                aria-label="Dozent-Studio Modus"
                data-testid="dozenten-mode-switcher"
                className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioMode === 'grammar'}
                  data-testid="dozenten-mode-grammar"
                  onClick={() => {
                    setStudioMode('grammar');
                    setErrorMessage(null);
                  }}
                  className={`flex flex-col items-start justify-center rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    studioMode === 'grammar'
                      ? 'bg-[#0F1B33] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F1B33]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-extrabold leading-tight">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Grammatik &amp; Übungen</span>
                  </span>
                  <span
                    className={`mt-0.5 text-[10px] font-medium leading-tight ${
                      studioMode === 'grammar' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    Lektionen &amp; A4-Blätter
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioMode === 'exam'}
                  data-testid="dozenten-mode-exam"
                  onClick={() => {
                    setStudioMode('exam');
                    setErrorMessage(null);
                  }}
                  className={`flex flex-col items-start justify-center rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    studioMode === 'exam'
                      ? 'bg-[#C81E1E] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F1B33]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-extrabold leading-tight">
                    <ClipboardCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Prüfungen</span>
                  </span>
                  <span
                    className={`mt-0.5 text-[10px] font-semibold leading-tight ${
                      studioMode === 'exam' ? 'text-rose-100' : 'text-slate-500'
                    }`}
                  >
                    telc · Goethe · ÖSD
                  </span>
                </button>
              </div>

              {studioMode === 'grammar' ? (
                <DozentenTopicPicker
                  selectedTopic={selectedTopic}
                  selectedCategoryLabel={selectedCategoryLabel}
                  level={level}
                  focusTense={focusTense}
                  supportLang={supportLang}
                  includeLesson={includeLesson}
                  includeExercises={includeExercises}
                  includeSolutions={includeSolutions}
                  sheetCount={sheetCount}
                  exerciseCount={exerciseCount}
                  exerciseMode={exerciseMode}
                  exerciseTypes={exerciseTypes}
                  customNotes={customNotes}
                  selectedListItems={selectedListItems}
                  isGenerating={isGenerating}
                  savedLessons={savedLessons}
                  activeLessonId={activeLesson?.id ?? null}
                  backupStatusMessage={backupStatusMessage}
                  onSelectTopic={(topic, catLabel, suggestedLevel) => {
                    setSelectedTopic(topic);
                    setSelectedCategoryLabel(catLabel);
                    setSelectedListItems([]);
                    if (suggestedLevel) setLevel(suggestedLevel);
                  }}
                  onChangeLevel={setLevel}
                  onChangeFocusTense={setFocusTense}
                  onChangeSupportLang={setSupportLang}
                  onChangeIncludeLesson={setIncludeLesson}
                  onChangeIncludeExercises={setIncludeExercises}
                  onChangeIncludeSolutions={setIncludeSolutions}
                  onChangeSheetCount={handleChangeSheetCount}
                  onChangeExerciseCount={setExerciseCount}
                  onChangeExerciseMode={setExerciseMode}
                  onToggleExerciseType={handleToggleExerciseType}
                  onChangeCustomNotes={setCustomNotes}
                  onClearListItems={() => setSelectedListItems([])}
                  onOpenVerbList={(listId) => {
                    setActiveVerbListId(listId);
                    setActiveTab('verblists');
                  }}
                  onLoadSavedLesson={(item) => {
                    setActiveLesson(item);
                    setSaveStatusMessage(null);
                  }}
                  onPrintSavedLesson={(item) => printDozentenLessonA4(item, 'worksheets')}
                  onDeleteSavedLesson={(id) => void handleDeleteSaved(id)}
                  onExportBackup={handleExportBackup}
                  onImportBackup={(file) => void handleImportBackup(file)}
                  onGenerate={handleGenerate}
                />
              ) : (
                <DozentenExamSidebar
                  institute={examInstitute}
                  level={examLevel}
                  title={examTitle}
                  sourceText={examSourceText}
                  isGenerating={isGeneratingExam}
                  generationProgress={examProgress}
                  savedExams={savedExams}
                  activeExamId={activeExam?.id ?? null}
                  backupStatusMessage={examBackupStatus}
                  onChangeInstitute={setExamInstitute}
                  onChangeLevel={setExamLevel}
                  onChangeTitle={setExamTitle}
                  onChangeSourceText={setExamSourceText}
                  onGenerate={() => void handleGenerateExam()}
                  onLoadExam={(item) => {
                    setActiveExam(item);
                    setExamSaveStatus(null);
                  }}
                  onPrintExam={(item, mode) => printDozentenExamA4(item, mode)}
                  onDeleteExam={handleDeleteSavedExam}
                  onExportBackup={handleExportExamsBackup}
                  onImportBackup={(file) => void handleImportExamsBackup(file)}
                />
              )}
            </div>

            <div className="lg:col-span-7 xl:col-span-8 print:w-full">
              {studioMode === 'grammar' ? (
                activeLesson ? (
                  <DozentenLessonViewer
                    key={activeLesson.id}
                    lesson={activeLesson}
                    isSaved={isActiveLessonSaved}
                    isSaving={isSaving}
                    saveStatusMessage={saveStatusMessage}
                    onUpdateLesson={handleUpdateActiveLesson}
                    onSave={handleSaveActiveLesson}
                    onOpenPresentation={() => setShowPresentation(true)}
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-[#0F1B33]">
                      <BookOpen className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 max-w-lg mx-auto">
                      <h2 className="text-lg font-extrabold text-[#0F1B33]">
                        Autoren- &amp; Unterrichts-Studio bereit
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Wähle links Niveau (A1–C2), Thema, Schwerpunkt/Zeitform und Anzahl der
                        Übungsblätter (1–4 Blätter à 25 Aufgaben) und klicke auf{' '}
                        <strong>„Kurs &amp; Übungen generieren“</strong>.
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                      <span>Tab 1: Grammatik-Handbuch (mein-deutschbuch.de Stil)</span>
                      <span>·</span>
                      <span>Tab 2: GoGermany A4-Übungsblätter (01–100)</span>
                      <span>·</span>
                      <span>Tab 3: Lösungsblatt &amp; Live-Editor</span>
                    </div>
                  </div>
                )
              ) : activeExam ? (
                <DozentenExamViewer
                  key={activeExam.id}
                  exam={activeExam}
                  isAdmin={true}
                  saveStatusMessage={examSaveStatus}
                  generationProgress={examProgress}
                />
              ) : (
                <div
                  data-testid="dozenten-exam-empty-state"
                  className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-[#C81E1E]">
                    <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 max-w-xl mx-auto">
                    <h2 className="text-lg font-extrabold text-[#0F1B33]">
                      Prüfungs-Generator (telc · Goethe · ÖSD) bereit
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Wähle links Prüfungsinstitut, Niveau (A1–C2) und gib einfach einen
                      Prüfungstitel / ein Thema ein (oder klicke auf{' '}
                      <strong>„Zufallsthema vorschlagen“</strong>). Mit einem Klick auf{' '}
                      <strong>„Komplette Prüfung generieren“</strong> entsteht ein druckfertiger
                      Original-Modelltest.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                    <span>1. Lesen (T1–T3)</span>
                    <span>·</span>
                    <span>2. Sprachbausteine (T1–T2)</span>
                    <span>·</span>
                    <span>3. Hören + Audio-Simulation &amp; Transkript</span>
                    <span>·</span>
                    <span>4. Schreiben &amp; Sprechen (A &amp; B)</span>
                    <span>·</span>
                    <span>5. GoGermany A4-Antwortbogen &amp; Prüferheft</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: KATEGORIE B VERB- & STRUKTURLISTEN */}
        {activeTab === 'verblists' && (
          <DozentenVerbListsPanel
            activeListId={activeVerbListId}
            supportLang={supportLang}
            onChangeListId={setActiveVerbListId}
            onChangeSupportLang={setSupportLang}
            onGenerateFromList={handleGenerateFromVerbList}
          />
        )}

        {/* TAB 3: TELC B2 MÜNDLICH TEIL 2 & TEIL 3 (UNTERRICHTS-, DRUCK- & EXPORT-STUDIO) */}
        {activeTab === 'muendlich-t23' && <DozentenMuendlichT23Panel />}

        {/* TAB 4: MEINE GESPEICHERTEN LEKTIONEN */}
        {activeTab === 'saved' && (
          <section className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={savedSearch}
                  onChange={(e) => setSavedSearch(e.target.value)}
                  placeholder="Gespeicherte Lektionen durchsuchen..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSavedLevelFilter('ALL')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                    savedLevelFilter === 'ALL'
                      ? 'bg-[#0F1B33] text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  Alle
                </button>
                {DOZENTEN_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSavedLevelFilter(lvl)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                      savedLevelFilter === lvl
                        ? 'bg-[#0F1B33] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={savedLessons.length === 0}
                  onClick={handleExportBackup}
                  className="ml-2 inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>JSON-Backup</span>
                </button>
                <button
                  type="button"
                  onClick={() => savedTabImportRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>JSON importieren</span>
                </button>
                <input
                  ref={savedTabImportRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleImportBackup(f);
                    e.target.value = '';
                  }}
                />
              </div>
            </div>

            {filteredSavedLessons.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                Noch keine gespeicherten Lektionen vorhanden. Generiere eine Lektion und klicke auf
                „Speichern“, um sie jederzeit für den Unterricht abzurufen.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredSavedLessons.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-extrabold text-[#0F1B33]">
                          Niveau {item.level} · {item.categoryLabel}
                        </span>
                        <span className="tabular-nums">
                          {new Date(item.updatedAt || item.createdAt).toLocaleDateString('de-DE')}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-extrabold text-[#0F1B33]">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {item.includeLesson ? 'Lektion' : ''}
                        {item.includeLesson && item.exercises.length > 0 ? ' · ' : ''}
                        {item.sheets && item.sheets.length > 0
                          ? `${item.sheets.length} A4-${item.sheets.length === 1 ? 'Blatt' : 'Blätter'} (${item.exercises.length} Aufgaben)`
                          : item.exercises.length > 0
                            ? `${item.exercises.length} Übungen`
                            : ''}
                        {item.supportLang !== 'de'
                          ? ` · Hilfe: ${item.supportLang === 'ar' ? 'العربية' : 'Français'}`
                          : ''}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLesson(item);
                          setActiveTab('generator');
                        }}
                        className="rounded-lg bg-[#0F1B33] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192B4D] cursor-pointer"
                      >
                        Öffnen
                      </button>
                      <button
                        type="button"
                        onClick={() => setPersonalPrintExercise(convertDozentenLessonToWorksheet(item))}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#C81E1E] px-2.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#AE1919] cursor-pointer"
                      >
                        <span>🖨️ Arbeitsblatt / PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => printDozentenLessonA4(item, 'complete')}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Komplett</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => printDozentenLessonA4(item, 'worksheets')}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Printer className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                        <span>Nur Übungen</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteSaved(item.id)}
                        aria-label="Lektion löschen"
                        className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Gespeicherte Prüfungen (telc · Goethe · ÖSD) */}
            {savedExams.length > 0 && (
              <div className="pt-4 space-y-3 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#0F1B33]">
                    Gespeicherte Prüfungen – telc · Goethe · ÖSD ({savedExams.length})
                  </h3>
                  <button
                    type="button"
                    onClick={handleExportExamsBackup}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prüfungen JSON-Backup</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {savedExams.map((exam) => (
                    <article
                      key={exam.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-extrabold text-[#C81E1E]">
                            {exam.institute} · Niveau {exam.level}
                          </span>
                          <span className="tabular-nums">
                            {new Date(exam.updatedAt || exam.createdAt).toLocaleDateString('de-DE')}
                          </span>
                        </div>
                        <h4 className="mt-1 text-base font-extrabold text-[#0F1B33]">
                          {exam.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                          {exam.spec.totalMinutes} Min. · {exam.spec.totalPoints} Pkt. · 60
                          Aufgaben + Schreiben &amp; Sprechen
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveExam(exam);
                            setStudioMode('exam');
                            setActiveTab('generator');
                          }}
                          className="rounded-lg bg-[#0F1B33] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192B4D] cursor-pointer"
                        >
                          Öffnen
                        </button>
                        <button
                          type="button"
                          onClick={() => printDozentenExamA4(exam, 'student')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Schülerheft</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => printDozentenExamA4(exam, 'teacher')}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <FileCheck2 className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                          <span>Prüferheft</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSavedExam(exam.id)}
                          aria-label="Prüfung löschen"
                          className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {showPresentation && activeLesson && (
        <DozentenPresentationModal
          lesson={activeLesson}
          onClose={() => setShowPresentation(false)}
        />
      )}

      {personalPrintExercise && (
        <WorksheetPrintPreviewModal
          exercise={personalPrintExercise}
          onClose={() => setPersonalPrintExercise(null)}
        />
      )}
    </div>
  );
}
