import {
  BookmarkCheck,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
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
  formatWorksheetHeader,
  groupDozentenExercisesIntoBlocks,
  parseHighlightedTokens,
} from '../../utils/dozentenStudioLogic';
import { printDozentenLessonA4 } from '../../utils/dozentenStudioStorage';

interface DozentenLessonViewerProps {
  lesson: DozentenStudioLesson;
  isSaved: boolean;
  isSaving: boolean;
  saveStatusMessage?: string | null;
  onSave: () => void;
  onOpenPresentation: () => void;
}

type ViewerTab = 'all' | 'lesson' | 'exercises' | 'solutions';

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

export function DozentenLessonViewer({
  lesson,
  isSaved,
  isSaving,
  saveStatusMessage,
  onSave,
  onOpenPresentation,
}: DozentenLessonViewerProps) {
  const [activeTab, setActiveTab] = useState<ViewerTab>('all');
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

  const showPart1 =
    lesson.includeLesson &&
    Boolean(lesson.lessonPart) &&
    (activeTab === 'all' || activeTab === 'lesson');
  const showPart2 =
    lesson.includeExercises &&
    lesson.exercises.length > 0 &&
    (activeTab === 'all' || activeTab === 'exercises');
  const showPart3 =
    lesson.includeSolutions &&
    lesson.exercises.length > 0 &&
    (activeTab === 'all' || activeTab === 'solutions');

  return (
    <div className="space-y-4">
      {/* Sticky Classroom Action & Export Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">
              Niveau <strong className="text-[#0F1B33]">{lesson.level}</strong> ·{' '}
              {lesson.categoryLabel}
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
              <span>Präsentationsmodus</span>
            </button>

            <button
              type="button"
              data-testid="dozenten-print-student-btn"
              onClick={() => printDozentenLessonA4(lesson, 'student')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#0F1B33]" aria-hidden="true" />
              <span>🖨️ Schüler-Arbeitsblatt drucken (A4)</span>
            </button>

            {lesson.exercises.length > 0 && (
              <button
                type="button"
                data-testid="dozenten-print-solutions-btn"
                onClick={() => printDozentenLessonA4(lesson, 'solutions')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>🖨️ Lösungsblatt drucken (A4)</span>
              </button>
            )}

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

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-1 border-t border-slate-100 pt-3">
          {(
            [
              { id: 'all', label: 'Komplettansicht', show: true },
              { id: 'lesson', label: 'Teil 1: Unterrichts-Lektion', show: lesson.includeLesson && Boolean(lesson.lessonPart) },
              {
                id: 'exercises',
                label: `Teil 2: Übungen (${lesson.exercises.length})`,
                show: lesson.includeExercises && lesson.exercises.length > 0,
              },
              {
                id: 'solutions',
                label: 'Teil 3: Lösungsblatt',
                show: lesson.includeSolutions && lesson.exercises.length > 0,
              },
            ] as const
          )
            .filter((tab) => tab.show)
            .map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0F1B33] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
        </div>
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

      {/* TEIL 2: ARBEITSBLATT IM MEIN-DEUTSCHBUCH.DE-FORMAT (A / B / C · 01.–30.) */}
      {showPart2 && (
        <section
          data-testid="dozenten-part2-exercises"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5 select-text"
        >
          {/* Kopfzeile exakt im mein-deutschbuch.de-Format */}
          <div className="space-y-3 border-b border-slate-200 pb-4">
            <div
              data-testid="dozenten-worksheet-header"
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#0F1B33] px-4 py-2.5 text-white"
            >
              <span className="text-sm sm:text-base font-extrabold tracking-tight">
                {formatWorksheetHeader(lesson.level, lesson.topic, 1)}
              </span>
              <span className="text-xs font-semibold text-amber-300 tabular-nums">
                Aufgaben 01. – {formatExerciseNumber(lesson.exercises.length)}.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                  Teil 2 · Interaktives Arbeitsblatt ({lesson.exercises.length} Aufgaben)
                </div>
                {checkedValues.length > 0 && (
                  <div className="mt-1 text-xs font-bold text-emerald-700 tabular-nums">
                    Ergebnis: {correctCount} / {checkedValues.length} geprüfte Antworten richtig
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="dozenten-check-answers-btn"
                  onClick={handleCheckAll}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192B4D] cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Antworten prüfen</span>
                </button>

                <button
                  type="button"
                  data-testid="dozenten-toggle-all-solutions-btn"
                  onClick={handleToggleAllSolutions}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {showAllSolutions ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{showAllSolutions ? 'Alle Lösungen ausblenden' : 'Alle Lösungen zeigen'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetExercises}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurücksetzen</span>
                </button>
              </div>
            </div>
          </div>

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
                  {/* SINGLE shared block heading & instruction — never repeated before individual items */}
                  <div className="rounded-xl border-l-4 border-[#0F1B33] bg-slate-100/90 px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0F1B33]">
                        {block.blockTitle}
                      </h3>
                      <span className="text-xs font-semibold text-slate-500 tabular-nums">
                        {formatExerciseNumber(firstNum)}. – {formatExerciseNumber(lastNum)}. ({block.items.length} Aufgaben)
                      </span>
                    </div>
                    <p
                      data-testid={`dozenten-block-instruction-${block.blockNumber}`}
                      className="mt-1 text-xs sm:text-sm font-semibold text-slate-700"
                    >
                      {block.instruction}
                    </p>
                  </div>

                  {/* Alphabetischer Wortkasten (Teil A) */}
                  {block.wordBank && block.wordBank.length > 0 && (
                    <div
                      data-testid="dozenten-word-bank"
                      className="rounded-xl border-2 border-[#0F1B33]/80 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1B33] leading-relaxed"
                    >
                      <span className="mr-2 text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                        Wortkasten:
                      </span>
                      <span>{block.wordBank.join(', ')}</span>
                    </div>
                  )}

                  {/* Tabellen-Übung (Teil B & Teil C) mit ausgefüllter Bsp.-Zeile */}
                  {isTableBlock && block.tableColumns ? (
                    <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
                      <table
                        data-testid={`dozenten-worksheet-table-${block.blockNumber}`}
                        className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm"
                      >
                        <thead>
                          <tr className="bg-[#0F1B33] text-white">
                            <th className="w-14 border-r border-white/15 px-2.5 py-2.5 font-bold">
                              Nr.
                            </th>
                            {block.tableColumns.map((col, cIdx) => (
                              <th
                                key={cIdx}
                                className="border-r border-white/15 px-3 py-2.5 font-bold last:border-r-0"
                              >
                                {col}
                              </th>
                            ))}
                            <th className="w-20 px-2.5 py-2.5 text-right font-bold">Lösung</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {block.exampleRow && block.exampleRow.length > 0 && (
                            <tr
                              data-testid={`dozenten-table-example-row-${block.blockNumber}`}
                              className="bg-amber-50/95 font-semibold text-[#0F1B33]"
                            >
                              <td className="border-r border-amber-200 px-2.5 py-2.5 font-extrabold text-[#C81E1E]">
                                Bsp.
                              </td>
                              {block.tableColumns.map((_, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="border-r border-amber-200 px-3 py-2.5 last:border-r-0"
                                >
                                  <HighlightSpan text={block.exampleRow?.[cIdx] || '—'} />
                                </td>
                              ))}
                              <td className="px-2.5 py-2.5 text-right text-[11px] font-bold uppercase tracking-wide text-amber-800">
                                Muster
                              </td>
                            </tr>
                          )}

                          {block.items.map((ex, rIdx) => {
                            const numLabel = formatExerciseNumber(ex.number);
                            const rowInputs = tableAnswers[ex.number] || {};
                            const checkState = checkedMap[ex.number];
                            const isRevealed = Boolean(revealedMap[ex.number]);
                            return (
                              <Fragment key={`item-${ex.number}`}>
                                <tr
                                  className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}
                                >
                                  <td className="border-r border-slate-200 px-2.5 py-2.5 align-top font-extrabold text-[#0F1B33] tabular-nums">
                                    <div className="flex items-center gap-1">
                                      <span>{numLabel}.</span>
                                      {checkState === true && (
                                        <CheckCircle2
                                          className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                                          aria-label="Richtig"
                                        />
                                      )}
                                      {checkState === false && (
                                        <XCircle
                                          className="h-3.5 w-3.5 shrink-0 text-rose-600"
                                          aria-label="Falsch"
                                        />
                                      )}
                                    </div>
                                  </td>
                                  <td className="border-r border-slate-200 px-3 py-2.5 align-top font-medium text-slate-900">
                                    <HighlightSpan text={ex.prompt} />
                                    {ex.hint && (
                                      <div className="mt-0.5 text-[11px] text-slate-500">
                                        ({ex.hint})
                                      </div>
                                    )}
                                  </td>
                                  {tableAnswerCols.map((colLabel, colIdx) => (
                                    <td
                                      key={colIdx}
                                      className="border-r border-slate-200 px-2 py-2 align-top"
                                    >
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
                                        className="w-full min-w-[90px] rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
                                      />
                                    </td>
                                  ))}
                                  <td className="px-2.5 py-2.5 align-top text-right">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setRevealedMap((prev) => ({
                                          ...prev,
                                          [ex.number]: !prev[ex.number],
                                        }))
                                      }
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1B33] hover:underline cursor-pointer"
                                    >
                                      {isRevealed ? (
                                        <>
                                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                          <span className="hidden sm:inline">Zu</span>
                                        </>
                                      ) : (
                                        <>
                                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                          <span className="hidden sm:inline">Lösung</span>
                                        </>
                                      )}
                                    </button>
                                  </td>
                                </tr>

                                {isRevealed && (
                                  <tr
                                    className="bg-emerald-50/90 text-xs sm:text-sm text-emerald-950"
                                  >
                                    <td className="border-r border-emerald-200 px-2.5 py-2 font-bold text-emerald-700">
                                      ✓
                                    </td>
                                    {ex.answerColumns &&
                                    ex.answerColumns.length === tableAnswerCols.length ? (
                                      <>
                                        <td className="border-r border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                                          <div className="font-bold">{ex.answer}</div>
                                          {ex.explanation && (
                                            <div className="mt-0.5 text-[11px] text-emerald-800">
                                              {ex.explanation}
                                            </div>
                                          )}
                                        </td>
                                        {ex.answerColumns.map((cellVal, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className="border-r border-emerald-200 px-3 py-2 font-bold text-emerald-900"
                                          >
                                            {cellVal}
                                          </td>
                                        ))}
                                        <td className="px-2.5 py-2" />
                                      </>
                                    ) : (
                                      <td
                                        colSpan={tableAnswerCols.length + 2}
                                        className="px-3 py-2"
                                      >
                                        <span className="font-bold text-emerald-900">
                                          Lösung: {ex.answer}
                                        </span>
                                        {ex.explanation && (
                                          <span className="ml-2 text-xs text-emerald-800">
                                            ({ex.explanation})
                                          </span>
                                        )}
                                      </td>
                                    )}
                                  </tr>
                                )}
                              </Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    /* Standard / Teil A Liste mit durchgehender Nummerierung 01.–10. */
                    <div className="space-y-2.5">
                      {block.items.map((ex) => {
                        const numLabel = formatExerciseNumber(ex.number);
                        const userVal = answers[ex.number] || '';
                        const checkState = checkedMap[ex.number];
                        const isRevealed = Boolean(revealedMap[ex.number]);
                        return (
                          <div
                            key={ex.number}
                            className="rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 sm:p-4 space-y-2"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="text-sm sm:text-base font-medium text-slate-900 leading-snug">
                                <span className="mr-2 font-extrabold text-[#0F1B33] tabular-nums">
                                  {numLabel}.
                                </span>
                                <HighlightSpan text={ex.prompt} />
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedMap((prev) => ({
                                    ...prev,
                                    [ex.number]: !prev[ex.number],
                                  }))
                                }
                                className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#0F1B33] hover:underline cursor-pointer"
                              >
                                {isRevealed ? (
                                  <>
                                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span className="hidden sm:inline">Verbergen</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span className="hidden sm:inline">Lösung</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {ex.hint && (
                              <div className="pl-6 text-xs text-slate-500">Hinweis: {ex.hint}</div>
                            )}

                            {/* Interactive Input */}
                            <div className="pl-0 sm:pl-6">
                              {ex.options && ex.options.length > 0 ? (
                                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                                  {ex.options.map((opt, oIdx) => {
                                    const selected = userVal === opt;
                                    return (
                                      <button
                                        key={oIdx}
                                        type="button"
                                        onClick={() => {
                                          setAnswers((prev) => ({ ...prev, [ex.number]: opt }));
                                          setCheckedMap((prev) => ({ ...prev, [ex.number]: null }));
                                        }}
                                        className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                          selected
                                            ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                            : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400'
                                        }`}
                                      >
                                        <span className="mr-1.5 font-bold opacity-75">
                                          {String.fromCharCode(65 + oIdx)})
                                        </span>
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : ex.type === 'schreib-sprech' ? (
                                <textarea
                                  rows={2}
                                  value={userVal}
                                  onChange={(e) => {
                                    setAnswers((prev) => ({ ...prev, [ex.number]: e.target.value }));
                                    setCheckedMap((prev) => ({ ...prev, [ex.number]: null }));
                                  }}
                                  placeholder="Antwort im Unterricht eingeben oder besprechen..."
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                                />
                              ) : countFillGaps(ex.prompt) >= 2 ||
                                block.layout === 'lueckentext-double-gap' ? (
                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  <input
                                    type="text"
                                    aria-label={`Aufgabe ${numLabel} – Lücke 1`}
                                    value={gapAnswers[ex.number]?.[0] || ''}
                                    onChange={(e) =>
                                      handleDoubleGapChange(ex.number, 0, e.target.value)
                                    }
                                    placeholder="Lücke 1 (Pos. 2 / Modalverb)..."
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                                  />
                                  <input
                                    type="text"
                                    aria-label={`Aufgabe ${numLabel} – Lücke 2`}
                                    value={gapAnswers[ex.number]?.[1] || ''}
                                    onChange={(e) =>
                                      handleDoubleGapChange(ex.number, 1, e.target.value)
                                    }
                                    placeholder="Lücke 2 (Satzende / Vollverb)..."
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                                  />
                                </div>
                              ) : (
                                <input
                                  type="text"
                                  value={userVal}
                                  onChange={(e) => {
                                    setAnswers((prev) => ({ ...prev, [ex.number]: e.target.value }));
                                    setCheckedMap((prev) => ({ ...prev, [ex.number]: null }));
                                  }}
                                  placeholder="Antwort eintippen..."
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                                />
                              )}

                              {/* Immediate Feedback */}
                              {checkState === true && (
                                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                  <span>Richtig!</span>
                                </div>
                              )}
                              {checkState === false && (
                                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-700">
                                  <XCircle className="h-4 w-4" aria-hidden="true" />
                                  <span>Noch nicht ganz richtig — prüfe die Lösung.</span>
                                </div>
                              )}

                              {/* Per-item Solution */}
                              {isRevealed && (
                                <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs sm:text-sm">
                                  <div className="font-bold text-emerald-900">Lösung: {ex.answer}</div>
                                  {ex.explanation && (
                                    <div className="mt-0.5 text-xs text-emerald-800">
                                      {ex.explanation}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TEIL 3: SEPARATER KOMPAKTER LÖSUNGSSCHLÜSSEL (01. – 30.) */}
      {showPart3 && (
        <section
          data-testid="dozenten-part3-solutions"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5 select-text"
        >
          <hr className="border-t-2 border-dashed border-slate-300" />
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F1B33]">
                Lösungsschlüssel (01. – {formatExerciseNumber(lesson.exercises.length)}.)
              </div>
              <p className="text-xs text-slate-500">
                Durchgehend nummeriert nach Blöcken A–D (wird beim Schüler-Arbeitsblatt ausgeblendet).
              </p>
            </div>
            <button
              type="button"
              onClick={() => printDozentenLessonA4(lesson, 'solutions')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#0F1B33] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Lösungsblatt drucken (A4)</span>
            </button>
          </div>

          <div className="space-y-5">
            {exerciseBlocks.map((block) => (
              <div key={`sol-block-${block.blockNumber}`} className="space-y-2">
                <h3 className="rounded-md border-l-3 border-[#C81E1E] bg-slate-50 px-3 py-1.5 text-xs sm:text-sm font-extrabold text-[#0F1B33]">
                  {block.blockTitle}
                </h3>
                <div className="divide-y divide-slate-100">
                  {block.items.map((ex) => (
                    <div key={ex.number} className="py-2 text-sm">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-extrabold text-[#0F1B33] tabular-nums">
                          {formatExerciseNumber(ex.number)}.
                        </span>
                        <span className="font-bold text-emerald-800">{ex.answer}</span>
                      </div>
                      {ex.explanation && (
                        <div className="mt-0.5 pl-7 text-xs text-slate-600">
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
