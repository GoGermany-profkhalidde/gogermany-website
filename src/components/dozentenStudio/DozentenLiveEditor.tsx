import { BookOpen, FileEdit, Plus, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DozentenStudioLesson } from '../../types/dozentenStudio';
import {
  parseWordBankInput,
  resolveDozentenWorksheetSheets,
  updateLessonHeaderAndIntro,
  updateLessonSheetMeta,
  updateLessonSheetQuestion,
} from '../../utils/dozentenStudioLogic';

interface DozentenLiveEditorProps {
  lesson: DozentenStudioLesson;
  onUpdateLesson: (updated: DozentenStudioLesson) => void;
  onSaveCloud: () => void;
  isSaving: boolean;
}

type EditorSection = 'sheets' | 'lesson';

export function DozentenLiveEditor({
  lesson,
  onUpdateLesson,
  onSaveCloud,
  isSaving,
}: DozentenLiveEditorProps) {
  const sheets = resolveDozentenWorksheetSheets(lesson);
  const [section, setSection] = useState<EditorSection>(sheets.length > 0 ? 'sheets' : 'lesson');
  const [selectedSheetNumber, setSelectedSheetNumber] = useState<number>(
    sheets[0]?.sheetNumber ?? 1
  );

  const activeSheet =
    sheets.find((s) => s.sheetNumber === selectedSheetNumber) ?? sheets[0] ?? null;

  const [wordBankDraft, setWordBankDraft] = useState<string>(
    activeSheet ? activeSheet.wordBank.join(' · ') : ''
  );

  useEffect(() => {
    setWordBankDraft(activeSheet ? activeSheet.wordBank.join(' · ') : '');
  }, [lesson.id, activeSheet?.sheetNumber]);

  const handleWordBankChange = (rawValue: string) => {
    setWordBankDraft(rawValue);
    if (!activeSheet) return;
    const parsed = parseWordBankInput(rawValue);
    onUpdateLesson(
      updateLessonSheetMeta(lesson, activeSheet.sheetNumber, {
        wordBank: parsed,
      })
    );
  };

  const handleInsertBlank = (sheetNum: number, qNum: string, currentText: string) => {
    const trimmed = currentText.trimEnd();
    const nextText = trimmed ? `${trimmed} ______________ ` : '______________ ';
    onUpdateLesson(
      updateLessonSheetQuestion(lesson, sheetNum, qNum, {
        text: nextText,
      })
    );
  };

  return (
    <section
      data-testid="dozenten-live-editor"
      className="print:hidden rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Live-Editor Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F1B33] text-[#FBBF24]">
            <FileEdit className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-[#0F1B33]">
              Live-Editor · Texte, Lücken, Lösungen &amp; Wortkasten bearbeiten
            </h3>
            <p className="text-xs text-slate-500">
              Alle Änderungen werden sofort lokal gespeichert und direkt im A4-Druck übernommen.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {sheets.length > 0 && (
              <button
                type="button"
                data-testid="dozenten-editor-mode-sheets"
                onClick={() => setSection('sheets')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  section === 'sheets'
                    ? 'bg-[#0F1B33] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Übungsblätter ({sheets.length})
              </button>
            )}
            <button
              type="button"
              data-testid="dozenten-editor-mode-lesson"
              onClick={() => setSection('lesson')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                section === 'lesson'
                  ? 'bg-[#0F1B33] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Titel &amp; Lektion
            </button>
          </div>

          <button
            type="button"
            onClick={onSaveCloud}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSaving ? 'Speichert...' : 'Änderungen sichern'}</span>
          </button>
        </div>
      </div>

      {/* SECTION A: EDIT WORKSHEET SHEETS */}
      {section === 'sheets' && activeSheet && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sheet switcher */}
          {sheets.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-3">
              {sheets.map((s) => (
                <button
                  key={s.sheetNumber}
                  type="button"
                  data-testid={`dozenten-editor-sheet-btn-${s.sheetNumber}`}
                  onClick={() => setSelectedSheetNumber(s.sheetNumber)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    activeSheet.sheetNumber === s.sheetNumber
                      ? 'bg-[#0F1B33] text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Blatt {s.sheetNumber}{' '}
                  <span className="opacity-75 font-normal tabular-nums">({s.rangeLabel})</span>
                </button>
              ))}
            </div>
          )}

          {/* Sheet Header Metadata */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label
                htmlFor="editor-sheet-title"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Titel des Übungsblatts (Blatt {activeSheet.sheetNumber})
              </label>
              <input
                id="editor-sheet-title"
                data-testid="dozenten-editor-sheet-title"
                type="text"
                value={activeSheet.title}
                onChange={(e) =>
                  onUpdateLesson(
                    updateLessonSheetMeta(lesson, activeSheet.sheetNumber, {
                      title: e.target.value,
                    })
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="editor-sheet-subtopic"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Schwerpunkt / Untertitel (Kopfzeile rechts)
              </label>
              <input
                id="editor-sheet-subtopic"
                type="text"
                value={activeSheet.subtopic || ''}
                onChange={(e) =>
                  onUpdateLesson(
                    updateLessonSheetMeta(lesson, activeSheet.sheetNumber, {
                      subtopic: e.target.value,
                    })
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="editor-sheet-instruction"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              Gemeinsame Arbeitsanweisung (1 Zeile für das gesamte Blatt)
            </label>
            <input
              id="editor-sheet-instruction"
              data-testid="dozenten-editor-sheet-instruction"
              type="text"
              value={activeSheet.instruction}
              onChange={(e) =>
                onUpdateLesson(
                  updateLessonSheetMeta(lesson, activeSheet.sheetNumber, {
                    instruction: e.target.value,
                  })
                )
              }
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="editor-sheet-wordbank"
                className="text-xs font-bold text-slate-700"
              >
                Wortkasten (mit „·“ oder Komma trennen; leer lassen für freies Ergänzen)
              </label>
              <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                {activeSheet.wordBank.length} Einträge
              </span>
            </div>
            <input
              id="editor-sheet-wordbank"
              data-testid="dozenten-editor-wordbank"
              type="text"
              value={wordBankDraft}
              onChange={(e) => handleWordBankChange(e.target.value)}
              placeholder="z. B. dürfen (4×) · können (5×) · müssen (5×) · sollen (3×)"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 25 Editable Question Rows */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>
                Aufgaben auf Blatt {activeSheet.sheetNumber} ({activeSheet.questions.length} Sätze)
              </span>
              <span className="text-[11px] font-normal text-slate-500">
                Lücken werden automatisch als Schreiblinie (______________) formatiert
              </span>
            </div>

            <div className="max-h-[520px] space-y-2 overflow-y-auto pr-1">
              {activeSheet.questions.map((q) => (
                <div
                  key={`edit-q-${activeSheet.sheetNumber}-${q.num}`}
                  className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5 space-y-2"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <span className="w-8 shrink-0 text-xs font-extrabold text-[#0F1B33] tabular-nums">
                      {q.num}.
                    </span>
                    <input
                      type="text"
                      data-testid={`dozenten-editor-q-text-${q.num}`}
                      aria-label={`Aufgabe ${q.num} Satztext`}
                      value={q.text}
                      onChange={(e) =>
                        onUpdateLesson(
                          updateLessonSheetQuestion(lesson, activeSheet.sheetNumber, q.num, {
                            text: e.target.value,
                          })
                        )
                      }
                      className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleInsertBlank(activeSheet.sheetNumber, q.num, q.text)}
                      title="Schreiblinie ______________ anfügen"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      <span>Lücke</span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:pl-10">
                    <div className="flex items-center gap-1.5 sm:w-56">
                      <span className="text-[11px] font-bold text-emerald-800 whitespace-nowrap">
                        Lösung:
                      </span>
                      <input
                        type="text"
                        data-testid={`dozenten-editor-q-answer-${q.num}`}
                        aria-label={`Aufgabe ${q.num} Lösung`}
                        value={q.answer}
                        onChange={(e) =>
                          onUpdateLesson(
                            updateLessonSheetQuestion(lesson, activeSheet.sheetNumber, q.num, {
                              answer: e.target.value,
                            })
                          )
                        }
                        className="w-full rounded-md border border-emerald-300 bg-emerald-50/40 px-2 py-1 text-xs font-bold text-emerald-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-1 items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                        Hinweis:
                      </span>
                      <input
                        type="text"
                        aria-label={`Aufgabe ${q.num} Erklärung`}
                        value={q.explanation || ''}
                        onChange={(e) =>
                          onUpdateLesson(
                            updateLessonSheetQuestion(lesson, activeSheet.sheetNumber, q.num, {
                              explanation: e.target.value,
                            })
                          )
                        }
                        placeholder="Optionaler grammatischer Hinweis..."
                        className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION B: EDIT LESSON HEADER & INTRO */}
      {section === 'lesson' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label
                htmlFor="editor-lesson-title"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Kurs- / Lektionstitel
              </label>
              <input
                id="editor-lesson-title"
                data-testid="dozenten-editor-lesson-title"
                type="text"
                value={lesson.title}
                onChange={(e) =>
                  onUpdateLesson(updateLessonHeaderAndIntro(lesson, { title: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="editor-lesson-subtopic"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Schwerpunkt / Zeitform
              </label>
              <input
                id="editor-lesson-subtopic"
                type="text"
                value={lesson.subtopic || ''}
                onChange={(e) =>
                  onUpdateLesson(updateLessonHeaderAndIntro(lesson, { subtopic: e.target.value }))
                }
                placeholder="z. B. Präsens & Präteritum"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {lesson.lessonPart ? (
            <>
              <div>
                <label
                  htmlFor="editor-lesson-intro"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Einführungstext (Teil 1 – Grammatik-Handbuch; [[Wort]] für Gelb-Markierung)
                </label>
                <textarea
                  id="editor-lesson-intro"
                  rows={3}
                  value={lesson.lessonPart.introDe}
                  onChange={(e) =>
                    onUpdateLesson(
                      updateLessonHeaderAndIntro(lesson, { introDe: e.target.value })
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="editor-lesson-merksaetze"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Merksätze (ein Merksatz pro Zeile)
                </label>
                <textarea
                  id="editor-lesson-merksaetze"
                  rows={4}
                  value={lesson.lessonPart.merksaetze.join('\n')}
                  onChange={(e) =>
                    onUpdateLesson(
                      updateLessonHeaderAndIntro(lesson, {
                        merksaetze: e.target.value.split('\n'),
                      })
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
                />
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs text-slate-600">
              <BookOpen className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span>
                Für diesen Kurs wurde nur Teil 2 (Übungsblätter) generiert. Du kannst oben Titel &amp;
                Schwerpunkt oder links alle Übungsblätter bearbeiten.
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
