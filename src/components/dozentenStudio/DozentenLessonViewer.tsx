import {
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileEdit,
  FileSpreadsheet,
  PenLine,
  Presentation,
  Printer,
  RotateCcw,
  Save,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Fragment, useState } from 'react';
import type { DozentenStudioLesson } from '../../types/dozentenStudio';
import {
  countFillGaps,
  evaluateClassroomAnswer,
  formatExerciseNumber,
  groupDozentenExercisesIntoBlocks,
  parseHighlightedTokens,
  resolveDozentenWorksheetSheets,
  splitBlankSegments,
} from '../../utils/dozentenStudioLogic';
import { printDozentenLessonA4 } from '../../utils/dozentenStudioStorage';
import { DozentenLiveEditor } from './DozentenLiveEditor';

interface DozentenLessonViewerProps {
  lesson: DozentenStudioLesson;
  isSaved: boolean;
  isSaving: boolean;
  saveStatusMessage?: string | null;
  onUpdateLesson: (updated: DozentenStudioLesson) => void;
  onSave: () => void;
  onOpenPresentation: () => void;
}

type ViewerTab = 'lesson' | 'worksheets' | 'solutions-editor';

function HighlightSpan({ text }: { text: string }) {
  const parts = parseHighlightedTokens(text);
  return (
    <>
      {parts.map((seg, idx) =>
        seg.highlighted ? (
          <mark
            key={idx}
            className="rounded bg-amber-200/80 px-1 py-0.5 font-bold text-[#0F1B33]"
          >
            {seg.text}
          </mark>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </>
  );
}

function GermanFlagIcon() {
  return (
    <svg
      viewBox="0 0 36 24"
      className="h-5 w-7 shrink-0 rounded-[2px] border border-slate-200 shadow-2xs"
      aria-hidden="true"
    >
      <rect width="36" height="8" y="0" fill="#111827" />
      <rect width="36" height="8" y="8" fill="#DC2626" />
      <rect width="36" height="8" y="16" fill="#FACC15" />
    </svg>
  );
}

export function DozentenLessonViewer({
  lesson,
  isSaved,
  isSaving,
  saveStatusMessage,
  onUpdateLesson,
  onSave,
  onOpenPresentation,
}: DozentenLessonViewerProps) {
  const defaultTab: ViewerTab =
    lesson.includeLesson && lesson.lessonPart ? 'lesson' : 'worksheets';
  const [activeTab, setActiveTab] = useState<ViewerTab>(defaultTab);
  const [interactiveMode, setInteractiveMode] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [gapAnswers, setGapAnswers] = useState<Record<number, [string, string]>>({});
  const [tableAnswers, setTableAnswers] = useState<Record<number, Record<number, string>>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean | null>>({});
  const [revealedMap, setRevealedMap] = useState<Record<number, boolean>>({});
  const [showAllSolutions, setShowAllSolutions] = useState(false);

  const supportDir = lesson.supportLang === 'ar' ? 'rtl' : 'ltr';

  const handleDoubleGapChange = (exerciseNumber: number, gapIdx: 0 | 1, value: string) => {
    setGapAnswers((prev) => {
      const current: [string, string] = prev[exerciseNumber] ? [...prev[exerciseNumber]] : ['', ''];
      current[gapIdx] = value;
      const combined = current.map((v) => v.trim()).filter(Boolean).join(' / ');
      setAnswers((prevAns) => ({ ...prevAns, [exerciseNumber]: combined }));
      return { ...prev, [exerciseNumber]: current };
    });
    setCheckedMap((prev) => ({ ...prev, [exerciseNumber]: null }));
  };

  const handleTableCellChange = (
    exerciseNumber: number,
    colIndex: number,
    value: string,
    answerColCount: number
  ) => {
    setTableAnswers((prev) => {
      const nextRow = { ...(prev[exerciseNumber] || {}), [colIndex]: value };
      const joined = Array.from({ length: answerColCount }, (_, idx) => (nextRow[idx] || '').trim())
        .filter(Boolean)
        .join(' ');
      setAnswers((prevAns) => ({ ...prevAns, [exerciseNumber]: joined }));
      return { ...prev, [exerciseNumber]: nextRow };
    });
    setCheckedMap((prev) => ({ ...prev, [exerciseNumber]: null }));
  };

  const speakGerman = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\[\[|\]\]/g, '');
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'de-DE';
    u.rate = 0.94;
    window.speechSynthesis.speak(u);
  };

  const handleCheckAll = () => {
    const next: Record<number, boolean | null> = {};
    for (const ex of lesson.exercises) {
      const val = answers[ex.number] || '';
      if (!val.trim()) {
        next[ex.number] = null;
      } else {
        const gaps = Math.max(1, countFillGaps(ex.prompt));
        next[ex.number] = evaluateClassroomAnswer(val, ex.answer, gaps);
      }
    }
    setCheckedMap(next);
  };

  const handleResetExercises = () => {
    setAnswers({});
    setGapAnswers({});
    setTableAnswers({});
    setCheckedMap({});
    setRevealedMap({});
    setShowAllSolutions(false);
  };

  const handleToggleAllSolutions = () => {
    const next = !showAllSolutions;
    setShowAllSolutions(next);
    const map: Record<number, boolean> = {};
    if (next) {
      for (const ex of lesson.exercises) {
        map[ex.number] = true;
      }
    }
    setRevealedMap(map);
  };

  const checkedValues = Object.values(checkedMap).filter((v) => v !== null);
  const correctCount = checkedValues.filter((v) => v === true).length;
  const exerciseBlocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
  const worksheetSheets = resolveDozentenWorksheetSheets(lesson);
  const totalWorksheetQuestions = worksheetSheets.reduce(
    (sum, s) => sum + s.questions.length,
    0
  );
  const hasLegacyTables =
    !(lesson.sheets && lesson.sheets.length > 0) &&
    exerciseBlocks.some((b) => Boolean(b.tableColumns && b.tableColumns.length >= 2));

  const showPart1 =
    lesson.includeLesson && Boolean(lesson.lessonPart) && activeTab === 'lesson';
  const showPart2 =
    lesson.includeExercises &&
    (worksheetSheets.length > 0 || lesson.exercises.length > 0) &&
    activeTab === 'worksheets';
  const showPart3 = activeTab === 'solutions-editor';

  return (
    <div className="space-y-5">
      {/* Sticky Authoring Toolbar: Title + 3 Dedicated A4 Print Modes + 3 Main Tabs */}
      <div className="print:hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3.5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">
              Niveau <strong className="text-[#0F1B33]">{lesson.level}</strong> ·{' '}
              {lesson.categoryLabel}
              {lesson.subtopic && <span> · {lesson.subtopic}</span>}
              {worksheetSheets.length > 0 && (
                <span className="tabular-nums">
                  {' '}
                  · {worksheetSheets.length}{' '}
                  {worksheetSheets.length === 1 ? 'A4-Blatt' : 'A4-Blätter'} (
                  {totalWorksheetQuestions} Aufgaben)
                </span>
              )}
              {lesson.supportLang !== 'de' && (
                <span>
                  {' '}
                  · Hilfe: {lesson.supportLang === 'ar' ? 'العربية' : 'Français'}
                </span>
              )}
            </div>
            <h2
              data-testid="dozenten-lesson-title"
              className="mt-0.5 text-lg sm:text-xl font-extrabold text-[#0F1B33]"
            >
              {lesson.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="dozenten-open-presentation-btn"
              onClick={onOpenPresentation}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#192B4D] whitespace-nowrap cursor-pointer"
            >
              <Presentation className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>Präsentation</span>
            </button>

            <button
              type="button"
              data-testid="dozenten-save-lesson-btn"
              onClick={onSave}
              disabled={isSaving}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                isSaved
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-[#FBBF24] text-[#0B1426] hover:bg-[#FDE047]'
              }`}
            >
              {isSaved ? (
                <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isSaving ? 'Speichert...' : isSaved ? 'Gespeichert' : 'Speichern'}</span>
            </button>
          </div>
        </div>

        {/* 3 Dedicated A4 Print Buttons */}
        <div
          data-testid="dozenten-print-bar"
          className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-2.5"
        >
          <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            A4-Druck:
          </span>

          <button
            type="button"
            data-testid="dozenten-print-complete-btn"
            onClick={() => printDozentenLessonA4(lesson, 'complete')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#A81818] whitespace-nowrap cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Komplettes Paket drucken</span>
          </button>

          <button
            type="button"
            data-testid="dozenten-print-student-btn"
            onClick={() => printDozentenLessonA4(lesson, 'student')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#192B4D] whitespace-nowrap cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            <span>Schüler-Material drucken</span>
          </button>

          {lesson.includeExercises && worksheetSheets.length > 0 && (
            <button
              type="button"
              data-testid="dozenten-print-worksheets-btn"
              onClick={() => printDozentenLessonA4(lesson, 'worksheets')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-100 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Nur Übungsblätter drucken</span>
            </button>
          )}
        </div>

        {saveStatusMessage && (
          <div className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            {saveStatusMessage}
          </div>
        )}

        {lesson.fallbackNotice && (
          <div
            data-testid="dozenten-fallback-notice"
            className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950"
          >
            {lesson.fallbackNotice}
          </div>
        )}

        {/* 3 Main Workspace Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lesson'}
              data-testid="dozenten-viewer-tab-lesson"
              onClick={() => setActiveTab('lesson')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'lesson'
                  ? 'bg-[#0F1B33] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tab 1: Detaillierte Lektion</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'worksheets'}
              data-testid="dozenten-viewer-tab-worksheets"
              onClick={() => setActiveTab('worksheets')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'worksheets'
                  ? 'bg-[#0F1B33] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Tab 2: Übungsblätter ({worksheetSheets.length} A4)
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'solutions-editor'}
              data-testid="dozenten-viewer-tab-solutions-editor"
              onClick={() => setActiveTab('solutions-editor')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'solutions-editor'
                  ? 'bg-[#0F1B33] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tab 3: Lösungsblatt &amp; Live-Editor</span>
            </button>
          </div>

          {showPart2 && !hasLegacyTables && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                data-testid="dozenten-toggle-interactive-btn"
                onClick={() => setInteractiveMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  interactiveMode
                    ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{interactiveMode ? 'Interaktiv: AN' : 'Interaktiv ausfüllen'}</span>
              </button>

              {interactiveMode && (
                <>
                  <button
                    type="button"
                    data-testid="dozenten-check-answers-btn"
                    onClick={handleCheckAll}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prüfen</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetExercises}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </>
              )}

              <button
                type="button"
                data-testid="dozenten-toggle-all-solutions-btn"
                onClick={handleToggleAllSolutions}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {showAllSolutions ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{showAllSolutions ? 'Lösungen zu' : 'Alle Lösungen'}</span>
              </button>
            </div>
          )}
        </div>

        {interactiveMode && checkedValues.length > 0 && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 tabular-nums">
            Ergebnis: {correctCount} / {checkedValues.length} geprüfte Antworten richtig
          </div>
        )}
      </div>

      {/* READABLE RAW TEXT FALLBACK (if Gemini returned readable non-JSON prose) */}
      {lesson.rawFallbackText &&
        (!lesson.lessonPart ||
          (lesson.lessonPart.rules.length === 0 &&
            lesson.lessonPart.tables.length === 0 &&
            !(lesson.lessonPart.detailedSections && lesson.lessonPart.detailedSections.length > 0))) &&
        lesson.exercises.length === 0 && (
          <section
            data-testid="dozenten-raw-fallback"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3 select-text"
          >
            <div className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider text-[#0F1B33]">
              Generierte Unterrichtslektion (Textansicht)
            </div>
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
              {lesson.rawFallbackText}
            </div>
          </section>
        )}

      {/* TEIL 1: STRUKTURIERTE UNTERRICHTS-LEKTION (MEIN-DEUTSCHBUCH.DE STIL) */}
      {showPart1 &&
        lesson.lessonPart &&
        !(
          lesson.rawFallbackText &&
          lesson.lessonPart.rules.length === 0 &&
          lesson.lessonPart.tables.length === 0 &&
          !(lesson.lessonPart.detailedSections && lesson.lessonPart.detailedSections.length > 0) &&
          lesson.exercises.length === 0
        ) && (
        <section
          data-testid="dozenten-part1-lesson"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-6 select-text"
        >
          <div className="border-b border-slate-200 pb-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
              Teil 1 · Strukturierte Unterrichts-Lektion
            </div>
            {lesson.lessonPart.introDe && (
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-800">
                <HighlightSpan text={lesson.lessonPart.introDe} />
              </p>
            )}
            {lesson.lessonPart.introSupport && (
              <p
                dir={supportDir}
                className="mt-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
              >
                {lesson.lessonPart.introSupport}
              </p>
            )}
            {lesson.lessonPart.learningGoals.length > 0 && (
              <div className="mt-3">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
                  Lernziele
                </div>
                <ul className="space-y-1 text-sm text-slate-700">
                  {lesson.lessonPart.learningGoals.map((goal, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 1. Satzbau-Tabelle & Formen-/Konjugationstabellen ganz oben */}
          {lesson.lessonPart.tables.length > 0 && (
            <div className="space-y-4">
              {lesson.lessonPart.tables.map((table, tIdx) => (
                <div key={tIdx} className="space-y-2">
                  <h3 className="text-sm font-extrabold text-[#0F1B33]">{table.title}</h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#0F1B33] text-white">
                          {table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="px-3 py-2 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2 text-slate-800">
                                <HighlightSpan text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2. Detaillierte Einzelanalyse (jedes Unterthema / Verb einzeln mit Bedeutungen & >=3 Beispielen) */}
          {lesson.lessonPart.detailedSections && lesson.lessonPart.detailedSections.length > 0 && (
            <div data-testid="dozenten-detailed-sections" className="space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Detaillierte Einzelanalyse &amp; Bedeutungen
              </h3>
              <div className="space-y-4">
                {lesson.lessonPart.detailedSections.map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 space-y-3"
                  >
                    <div className="border-b border-slate-200 pb-2">
                      <h4 className="text-base font-extrabold text-[#0F1B33]">{sec.heading}</h4>
                      {sec.summaryDe && (
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">
                          <HighlightSpan text={sec.summaryDe} />
                        </p>
                      )}
                      {sec.summarySupport && (
                        <p dir={supportDir} className="mt-1 text-xs sm:text-sm text-slate-600">
                          {sec.summarySupport}
                        </p>
                      )}
                    </div>

                    <div className="space-y-3">
                      {sec.usages.map((usage, uIdx) => (
                        <div
                          key={uIdx}
                          className="rounded-lg border border-slate-200/80 bg-white p-3.5 space-y-2"
                        >
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="text-sm font-extrabold text-[#C81E1E]">
                              ▸ {usage.meaningTitle}
                            </span>
                            {usage.meaningSupport && (
                              <span dir={supportDir} className="text-xs font-medium text-slate-500">
                                ({usage.meaningSupport})
                              </span>
                            )}
                          </div>
                          {usage.examples.length > 0 && (
                            <ul className="space-y-1.5 pl-1">
                              {usage.examples.map((ex, eIdx) => (
                                <li
                                  key={eIdx}
                                  className="flex items-start justify-between gap-2 text-sm text-slate-800"
                                >
                                  <div className="space-y-0.5">
                                    <div>
                                      <span className="mr-1.5 text-slate-400">•</span>
                                      <HighlightSpan text={ex.sentence} />
                                      {ex.contextNote && (
                                        <span className="ml-1.5 text-xs italic text-slate-500">
                                          ({ex.contextNote})
                                        </span>
                                      )}
                                    </div>
                                    {ex.translationSupport && (
                                      <div dir={supportDir} className="pl-3.5 text-xs text-slate-600">
                                        {ex.translationSupport}
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => speakGerman(ex.sentence)}
                                    aria-label={`Beispielsatz anhören: ${ex.sentence.replace(/\[\[|\]\]/g, '').slice(0, 40)}`}
                                    className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F1B33] cursor-pointer"
                                  >
                                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Sonderfälle & Ausnahmen */}
          {lesson.lessonPart.specialCases && lesson.lessonPart.specialCases.length > 0 && (
            <div data-testid="dozenten-special-cases" className="space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Sonderfälle &amp; Ausnahmen
              </h3>
              <div className="space-y-3">
                {lesson.lessonPart.specialCases.map((sc, scIdx) => (
                  <div
                    key={scIdx}
                    className="rounded-xl border border-slate-200 border-l-4 border-l-[#0F1B33] bg-slate-50/70 p-4 space-y-2"
                  >
                    <div className="text-sm font-extrabold text-[#0F1B33]">{sc.title}</div>
                    <p className="text-sm leading-relaxed text-slate-800">
                      <HighlightSpan text={sc.explanationDe} />
                    </p>
                    {sc.explanationSupport && (
                      <p dir={supportDir} className="text-xs sm:text-sm text-slate-600">
                        {sc.explanationSupport}
                      </p>
                    )}
                    {sc.examples.length > 0 && (
                      <ul className="space-y-1 pt-1">
                        {sc.examples.map((ex, eIdx) => (
                          <li
                            key={eIdx}
                            className="flex items-start justify-between gap-2 text-sm text-slate-800"
                          >
                            <div>
                              <span className="mr-1.5 font-bold text-[#C81E1E]">→</span>
                              <HighlightSpan text={ex} />
                            </div>
                            <button
                              type="button"
                              onClick={() => speakGerman(ex)}
                              aria-label="Sonderfall-Beispiel anhören"
                              className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-[#0F1B33] cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Schritt-für-Schritt-Regeln (Strukturübersicht) */}
          {lesson.lessonPart.rules.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Strukturregeln &amp; Satzbau-Formeln
              </h3>
              <div className="space-y-3">
                {lesson.lessonPart.rules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2"
                  >
                    <div className="text-sm font-bold text-[#0F1B33]">
                      <span className="mr-1.5 text-[#C81E1E] tabular-nums">
                        {rule.stepNumber}.
                      </span>
                      {rule.title}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-800">
                      <HighlightSpan text={rule.explanationDe} />
                    </p>
                    {rule.explanationSupport && (
                      <p dir={supportDir} className="text-sm text-slate-600">
                        {rule.explanationSupport}
                      </p>
                    )}
                    {rule.formula && (
                      <div className="inline-block rounded-md border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs sm:text-sm font-bold text-[#0F1B33]">
                        {rule.formula}
                      </div>
                    )}
                    {rule.signalWords && rule.signalWords.length > 0 && (
                      <div className="pt-1 text-xs text-slate-600">
                        <strong className="text-slate-800">Signalwörter / Endungen:</strong>{' '}
                        {rule.signalWords.map((w, wIdx) => (
                          <span key={wIdx}>
                            {wIdx > 0 && ' · '}
                            <mark className="rounded bg-amber-200/80 px-1 py-0.5 font-bold text-[#0F1B33]">
                              {w}
                            </mark>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Merksätze & Typische Fehler */}
          {(lesson.lessonPart.merksaetze.length > 0 ||
            lesson.lessonPart.typicalMistakes.length > 0) && (
            <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-4 space-y-3">
              <div className="text-sm font-extrabold text-amber-950">
                Achtung · Merksätze &amp; typische Fehler
              </div>
              {lesson.lessonPart.merksaetze.length > 0 && (
                <ul className="space-y-1 text-sm text-amber-950">
                  {lesson.lessonPart.merksaetze.map((m, idx) => (
                    <li key={idx}>
                      • <HighlightSpan text={m} />
                    </li>
                  ))}
                </ul>
              )}
              {lesson.lessonPart.typicalMistakes.length > 0 && (
                <div className="space-y-2 pt-1">
                  {lesson.lessonPart.typicalMistakes.map((err, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs sm:text-sm space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold text-rose-700 line-through">
                          ✗ {err.wrong}
                        </span>
                        <span className="text-slate-400">→</span>
                        <span className="font-bold text-emerald-700">✓ {err.correct}</span>
                      </div>
                      {err.tipDe && <div className="text-xs text-slate-600">{err.tipDe}</div>}
                      {err.tipSupport && (
                        <div dir={supportDir} className="text-xs text-slate-500">
                          {err.tipSupport}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. Zusammenfassende Beispielsätze */}
          {lesson.lessonPart.examples.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Alltagsnahe Beispielsätze ({lesson.lessonPart.examples.length})
              </h3>
              <ol className="space-y-2">
                {lesson.lessonPart.examples.map((ex, idx) => (
                  <li
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/40 px-3.5 py-2.5"
                  >
                    <div className="space-y-0.5 text-sm">
                      <div className="text-slate-900">
                        <span className="mr-2 font-bold text-slate-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <HighlightSpan text={ex.german} />
                        {ex.grammarNote && (
                          <span className="ml-2 text-xs text-slate-500">({ex.grammarNote})</span>
                        )}
                      </div>
                      {ex.translationSupport && (
                        <div dir={supportDir} className="text-xs sm:text-sm text-slate-600">
                          {ex.translationSupport}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakGerman(ex.german)}
                      aria-label="Beispielsatz anhören"
                      className="shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-[#0F1B33] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* TEIL 2: OFFIZIELLE GOGERMANY A4-ARBEITSBLÄTTER (JE 25 AUFGABEN PRO A4-SEITE) */}
      {showPart2 && !hasLegacyTables && (
        <section
          data-testid="dozenten-part2-exercises"
          className="space-y-6 select-text"
        >
          {worksheetSheets.map((sheet) => (
            <article
              key={`a4-sheet-${sheet.sheetNumber}`}
              data-testid={`dozenten-a4-sheet-${sheet.sheetNumber}`}
              className="gg-a4-sheet mx-auto max-w-[210mm] rounded-lg border border-slate-200 bg-white px-5 py-6 shadow-sm sm:px-9 sm:py-8 print:border-0 print:p-0 print:shadow-none break-after-page"
            >
              {/* Offizielle GoGermany Kopfzeile */}
              <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2.5">
                  <GermanFlagIcon />
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold leading-none tracking-tight text-slate-900">
                      GoGermany
                    </div>
                    <div className="mt-1 text-[11px] font-medium text-slate-600">
                      Dozent-Studio · Deutsch als Fremdsprache (gogermany.eu)
                    </div>
                  </div>
                </div>
                <div className="text-right text-xs leading-snug text-slate-800">
                  <div>
                    <span className="font-bold text-slate-900">Niveau:</span>{' '}
                    <span className="font-extrabold text-[#0F1B33]">{lesson.level}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">
                      Blatt {sheet.sheetNumber} von {sheet.totalSheets}:
                    </span>{' '}
                    <span>{sheet.subtopic || lesson.topic}</span>
                  </div>
                </div>
              </header>

              {/* Übungs-Banner */}
              <div
                data-testid={`dozenten-sheet-banner-${sheet.sheetNumber}`}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 border-l-4 border-red-600 bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-900"
              >
                <span>{sheet.title}</span>
                <span className="shrink-0 text-xs sm:text-sm font-extrabold text-[#0F1B33] tabular-nums">
                  {sheet.rangeLabel}
                </span>
              </div>

              {/* Schüler-Zeile: 3 gleich große Felder mit Linie darunter */}
              <div className="mt-4 grid grid-cols-1 gap-4 text-xs font-semibold text-slate-700 sm:grid-cols-3">
                <div className="flex items-end gap-2">
                  <span className="shrink-0">Name:</span>
                  <span className="flex-1 border-b border-slate-500 pb-2" />
                </div>
                <div className="flex items-end gap-2">
                  <span className="shrink-0">Kurs / Gruppe:</span>
                  <span className="flex-1 border-b border-slate-500 pb-2" />
                </div>
                <div className="flex items-end gap-2">
                  <span className="shrink-0">Datum:</span>
                  <span className="flex-1 border-b border-slate-500 pb-2" />
                </div>
              </div>

              {/* Arbeitsanweisung (exakt 1 gemeinsame Anweisung pro Blatt, kursiv) */}
              <p
                data-testid={`dozenten-sheet-instruction-${sheet.sheetNumber}`}
                className="mt-4 text-sm italic text-slate-700"
              >
                {sheet.instruction}
              </p>

              {/* Wortkasten (nur wenn wordBank.length > 0) */}
              {sheet.wordBank.length > 0 && (
                <div
                  data-testid={`dozenten-word-bank-${sheet.sheetNumber}`}
                  className="mt-3 rounded border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed"
                >
                  <span className="mr-2 font-extrabold uppercase tracking-wide text-red-700">
                    Wortkasten:
                  </span>
                  <span>{sheet.wordBank.join(' · ')}</span>
                </div>
              )}

              {/* 25 Aufgaben (kompakt, damit alle 25 sauber auf EINE A4-Seite passen) */}
              <ol className="mt-4 space-y-1.5 text-[13px] sm:text-sm leading-snug text-slate-900">
                {sheet.questions.map((q) => {
                  const qNum = Number.parseInt(q.num, 10) || 1;
                  const segments = splitBlankSegments(q.text);
                  const gapCount = Math.max(0, segments.length - 1);
                  const isRevealed = Boolean(revealedMap[qNum]);
                  const checkState = checkedMap[qNum];

                  return (
                    <li
                      key={`${sheet.sheetNumber}-${q.num}`}
                      className="rounded px-1 py-0.5 transition-colors hover:bg-slate-50/80 print:hover:bg-transparent"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5 min-w-0 flex-1">
                          <span className="w-7 shrink-0 font-bold text-[#0F1B33] tabular-nums">
                            {q.num}.
                          </span>
                          <div className="min-w-0 flex-1">
                            {segments.map((seg, sIdx) => (
                              <Fragment key={sIdx}>
                                <HighlightSpan text={seg} />
                                {sIdx < gapCount && (
                                  <>
                                    {interactiveMode ? (
                                      <>
                                        <input
                                          type="text"
                                          aria-label={`Aufgabe ${q.num} – Lücke ${sIdx + 1}`}
                                          value={
                                            gapCount >= 2
                                              ? gapAnswers[qNum]?.[sIdx as 0 | 1] || ''
                                              : answers[qNum] || ''
                                          }
                                          onChange={(e) => {
                                            if (gapCount >= 2 && (sIdx === 0 || sIdx === 1)) {
                                              handleDoubleGapChange(qNum, sIdx, e.target.value);
                                            } else {
                                              setAnswers((prev) => ({
                                                ...prev,
                                                [qNum]: e.target.value,
                                              }));
                                              setCheckedMap((prev) => ({
                                                ...prev,
                                                [qNum]: null,
                                              }));
                                            }
                                          }}
                                          className="print:hidden mx-1 inline-block w-32 border-b-2 border-[#0F1B33] bg-slate-50 px-1.5 py-0.5 text-xs font-semibold text-[#0F1B33] focus:bg-amber-50 focus:outline-none"
                                        />
                                        <span className="hidden print:inline-block min-w-[130px] border-b border-slate-800 mx-1 align-baseline" />
                                      </>
                                    ) : (
                                      <span
                                        aria-label="Schreiblinie"
                                        className="border-b border-slate-800 inline-block min-w-[130px] mx-1 align-baseline"
                                      >
                                        &nbsp;
                                      </span>
                                    )}
                                  </>
                                )}
                              </Fragment>
                            ))}

                            {interactiveMode && checkState === true && (
                              <CheckCircle2
                                className="ml-1.5 inline h-3.5 w-3.5 text-emerald-600 print:hidden"
                                aria-label="Richtig"
                              />
                            )}
                            {interactiveMode && checkState === false && (
                              <XCircle
                                className="ml-1.5 inline h-3.5 w-3.5 text-rose-600 print:hidden"
                                aria-label="Falsch"
                              />
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setRevealedMap((prev) => ({
                              ...prev,
                              [qNum]: !prev[qNum],
                            }))
                          }
                          aria-label={`Lösung für Aufgabe ${q.num} umschalten`}
                          className="print:hidden shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F1B33] cursor-pointer"
                        >
                          {isRevealed ? (
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isRevealed && (
                        <div className="print:hidden mt-1 ml-9 rounded border border-emerald-200 bg-emerald-50/90 px-2.5 py-1 text-xs text-emerald-950">
                          <span className="font-bold">Lösung {q.num}:</span> {q.answer}
                          {q.explanation && (
                            <span className="ml-1.5 text-emerald-800">({q.explanation})</span>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>

              {/* Offizielle GoGermany Fußzeile */}
              <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 pt-2.5 text-[11px] text-slate-500">
                <span>
                  GoGermany · Dozent-Studio (gogermany.eu) – {lesson.topic} {lesson.level} Blatt{' '}
                  {sheet.sheetNumber}
                </span>
                <span className="font-semibold tabular-nums">
                  Seite {sheet.sheetNumber} von {sheet.totalSheets}
                </span>
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* LEGACY TABELLEN-ARBEITSBLATT FALLBACK (nur für ältere gespeicherte Tabellen-Übungen) */}
      {showPart2 && hasLegacyTables && (
        <section
          data-testid="dozenten-part2-exercises"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5 select-text"
        >
          <div className="space-y-6">
            {exerciseBlocks.map((block) => {
              const firstNum = block.items[0]?.number ?? 1;
              const lastNum = block.items[block.items.length - 1]?.number ?? firstNum;
              const isTableBlock = Boolean(block.tableColumns && block.tableColumns.length >= 2);
              const tableAnswerCols = isTableBlock && block.tableColumns ? block.tableColumns.slice(1) : [];

              return (
                <div
                  key={`block-${block.blockNumber}`}
                  data-testid={`dozenten-exercise-block-${block.blockNumber}`}
                  className="space-y-3"
                >
                  <div className="border-l-4 border-red-600 bg-slate-100 px-4 py-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-slate-900">
                      <span>{block.blockTitle}</span>
                      <span className="text-xs font-extrabold text-[#0F1B33] tabular-nums">
                        Aufgaben {formatExerciseNumber(firstNum)} – {formatExerciseNumber(lastNum)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm italic text-slate-700">
                      {block.instruction}
                    </p>
                  </div>

                  {block.wordBank && block.wordBank.length > 0 && (
                    <div className="rounded border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900">
                      <span className="mr-2 font-extrabold uppercase text-red-700">Wortkasten:</span>
                      <span>{block.wordBank.join(' · ')}</span>
                    </div>
                  )}

                  {isTableBlock && block.tableColumns ? (
                    <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
                      <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#0F1B33] text-white">
                            <th className="w-14 border-r border-white/15 px-2.5 py-2 font-bold">Nr.</th>
                            {block.tableColumns.map((col, cIdx) => (
                              <th key={cIdx} className="border-r border-white/15 px-3 py-2 font-bold last:border-r-0">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {block.exampleRow && block.exampleRow.length > 0 && (
                            <tr className="bg-amber-50/95 font-semibold text-[#0F1B33]">
                              <td className="border-r border-amber-200 px-2.5 py-2 font-extrabold text-red-700">Bsp.</td>
                              {block.tableColumns.map((_, cIdx) => (
                                <td key={cIdx} className="border-r border-amber-200 px-3 py-2 last:border-r-0">
                                  <HighlightSpan text={block.exampleRow?.[cIdx] || '—'} />
                                </td>
                              ))}
                            </tr>
                          )}
                          {block.items.map((ex, rIdx) => {
                            const numLabel = formatExerciseNumber(ex.number);
                            const rowInputs = tableAnswers[ex.number] || {};
                            return (
                              <tr key={ex.number} className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                                <td className="border-r border-slate-200 px-2.5 py-2 font-bold text-[#0F1B33] tabular-nums">
                                  {numLabel}.
                                </td>
                                <td className="border-r border-slate-200 px-3 py-2 text-slate-900">
                                  <HighlightSpan text={ex.prompt} />
                                </td>
                                {tableAnswerCols.map((colLabel, colIdx) => (
                                  <td key={colIdx} className="border-r border-slate-200 px-2 py-1.5 last:border-r-0">
                                    <input
                                      type="text"
                                      aria-label={`Aufgabe ${numLabel} – ${colLabel}`}
                                      value={rowInputs[colIdx] || ''}
                                      onChange={(e) =>
                                        handleTableCellChange(
                                          ex.number,
                                          colIdx,
                                          e.target.value,
                                          tableAnswerCols.length
                                        )
                                      }
                                      placeholder="................"
                                      className="w-full min-w-[90px] rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                                    />
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <ol className="space-y-1.5 text-sm text-slate-900">
                      {block.items.map((ex) => (
                        <li key={ex.number} className="flex items-baseline gap-2.5">
                          <span className="w-7 shrink-0 font-bold text-[#0F1B33] tabular-nums">
                            {formatExerciseNumber(ex.number)}.
                          </span>
                          <span>
                            {splitBlankSegments(ex.prompt).map((seg, sIdx, arr) => (
                              <Fragment key={sIdx}>
                                <HighlightSpan text={seg} />
                                {sIdx < arr.length - 1 && (
                                  <span className="border-b border-slate-800 inline-block min-w-[130px] mx-1 align-baseline">
                                    &nbsp;
                                  </span>
                                )}
                              </Fragment>
                            ))}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* EMPTY STATES WHEN TAB HAS NO PART */}
      {activeTab === 'lesson' && !lesson.lessonPart && !lesson.rawFallbackText && (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Für diesen Kurs wurde nur Teil 2 (Übungsblätter) generiert. Aktiviere links „Teil 1:
          Detaillierte Lektion“, um das Grammatik-Handbuch mitzugenerieren.
        </section>
      )}

      {activeTab === 'worksheets' && worksheetSheets.length === 0 && (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Für diesen Kurs wurden keine Übungsblätter generiert.
        </section>
      )}

      {/* TAB 3: LÖSUNGSBLATT & LIVE-EDITOR */}
      {showPart3 && (
        <div className="space-y-6">
          <DozentenLiveEditor
            lesson={lesson}
            onUpdateLesson={onUpdateLesson}
            onSaveCloud={onSave}
            isSaving={isSaving}
          />

          {worksheetSheets.length > 0 && (
            <section
              data-testid="dozenten-part3-solutions"
              className="gg-a4-solutions-sheet mx-auto max-w-[210mm] rounded-lg border border-slate-200 bg-white px-5 py-6 shadow-sm sm:px-9 sm:py-8 print:border-0 print:p-0 print:shadow-none break-before-page select-text"
            >
              {/* Offizielle GoGermany Kopfzeile für Lösungsblatt */}
              <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2.5">
                  <GermanFlagIcon />
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold leading-none tracking-tight text-slate-900">
                      GoGermany · Lösungsblatt
                    </div>
                    <div className="mt-1 text-[11px] font-medium text-slate-600">
                      Dozent-Studio · Deutsch als Fremdsprache (gogermany.eu)
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right text-xs leading-snug text-slate-800">
                    <div>
                      <span className="font-bold text-slate-900">Niveau:</span>{' '}
                      <span className="font-extrabold text-[#0F1B33]">{lesson.level}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">Thema:</span>{' '}
                      <span>{lesson.topic}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="dozenten-print-solutions-btn"
                    onClick={() => printDozentenLessonA4(lesson, 'solutions')}
                    className="print:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:border-[#0F1B33] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                    <span>Nur Lösungsblatt drucken</span>
                  </button>
                </div>
              </header>

              {/* Lösungs-Banner */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-l-4 border-red-600 bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-900">
                <span>Kompakter Lösungsschlüssel (für Dozenten)</span>
                <span className="text-xs sm:text-sm font-extrabold text-[#0F1B33] tabular-nums">
                  Aufgaben 01 – {formatExerciseNumber(totalWorksheetQuestions)}
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {worksheetSheets.map((sheet) => (
                  <div key={`sol-sheet-${sheet.sheetNumber}`} className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1 text-xs sm:text-sm font-extrabold text-[#0F1B33]">
                      <span>
                        Blatt {sheet.sheetNumber}: {sheet.title}
                      </span>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {sheet.rangeLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-4 md:grid-cols-5">
                      {sheet.questions.map((q) => (
                        <div
                          key={`sol-${sheet.sheetNumber}-${q.num}`}
                          className="rounded border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-xs leading-snug"
                        >
                          <span className="mr-1 font-extrabold text-[#0F1B33] tabular-nums">
                            {q.num}.
                          </span>
                          <span className="font-bold text-emerald-900">{q.answer}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Fußzeile Lösungsblatt */}
              <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 pt-2.5 text-[11px] text-slate-500">
                <span>
                  GoGermany · Dozent-Studio (gogermany.eu) – Lösungsblatt {lesson.topic}{' '}
                  {lesson.level}
                </span>
                <span className="font-semibold">Lösungsblatt (vertraulich für Dozenten)</span>
              </footer>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
