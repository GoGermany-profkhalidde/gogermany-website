import { useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { FileText, Printer, X } from 'lucide-react';
import type { StudioWorksheetExercise } from '../../types/worksheetPrint';
import {
  buildWorksheetPagePlan,
  WORKSHEET_FOOTER_BRAND,
  WORKSHEET_HEADER_BRAND,
} from '../../utils/worksheetPrintEngine';
import { LOGO_SRC } from '../BrandLogo';

interface WorksheetPrintPreviewModalProps {
  exercise: StudioWorksheetExercise;
  onClose: () => void;
}

/**
 * Fullscreen DIN-A4 Print & PDF Generator Preview for Prof. Khalid.
 *
 * Uses a portal directly under document.body (#gg-personal-worksheet-print-root)
 * combined with body.gg-printing-personal-worksheet so @media print hides all
 * website navigation, dark backgrounds, and modals cleanly while preserving:
 * - @page { size: A4 portrait; margin: 12mm 14mm; }
 * - Student sheets (max 25 tasks/page) with centered 310px watermark (opacity: 0.08)
 * - Separate solution sheet forced onto its own final page (page-break-before: always)
 */
export function WorksheetPrintPreviewModal({
  exercise,
  onClose,
}: WorksheetPrintPreviewModalProps) {
  const plan = useMemo(() => buildWorksheetPagePlan(exercise), [exercise]);

  useEffect(() => {
    document.body.classList.add('gg-printing-personal-worksheet');
    const prevTitle = document.title;
    document.title = `${plan.exerciseTitle} – GoGermany Arbeitsblatt`;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('gg-printing-personal-worksheet');
      document.title = prevTitle;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, plan.exerciseTitle]);

  const handlePrint = () => {
    window.print();
  };

  const content = (
    <div
      id="gg-personal-worksheet-print-root"
      data-testid="worksheet-print-preview-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`DIN-A4 Druckvorschau: ${plan.exerciseTitle}`}
      className="fixed inset-0 z-[120] overflow-y-auto bg-slate-900/80 backdrop-blur-xs print:static print:inset-auto print:z-auto print:overflow-visible print:bg-white print:backdrop-blur-none"
    >
      {/* Exact DIN-A4 Portrait Print Rules scoped cleanly while this modal is open */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm 14mm;
          }
          html, body {
            background: #ffffff !important;
            color: #0f172a !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body.gg-printing-personal-worksheet > *:not(#gg-personal-worksheet-print-root) {
            display: none !important;
          }
          #gg-personal-worksheet-print-root {
            position: static !important;
            inset: auto !important;
            display: block !important;
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
            overflow: visible !important;
          }
          #gg-personal-worksheet-print-root .gg-no-print {
            display: none !important;
          }
          #gg-personal-worksheet-print-root .gg-personal-sheet-stack {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
          }
          #gg-personal-worksheet-print-root .gg-personal-a4-page {
            width: 100% !important;
            max-width: none !important;
            min-height: 271mm !important;
            height: 271mm !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: #ffffff !important;
            position: relative !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            page-break-after: always !important;
            break-after: page !important;
          }
          #gg-personal-worksheet-print-root .gg-personal-a4-page:last-of-type {
            page-break-after: auto !important;
            break-after: auto !important;
          }
          #gg-personal-worksheet-print-root .gg-personal-solutions-page {
            height: auto !important;
            min-height: 271mm !important;
            overflow: visible !important;
            page-break-before: always !important;
            break-before: page !important;
          }
          #gg-personal-worksheet-print-root .gg-instruction-box {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #gg-personal-worksheet-print-root .gg-watermark-img {
            opacity: 0.08 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #gg-personal-worksheet-print-root .gg-solutions-bar {
            background-color: #0f172a !important;
            color: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #gg-personal-worksheet-print-root ol,
          #gg-personal-worksheet-print-root li {
            list-style: none !important;
            list-style-type: none !important;
          }
        }
      `}</style>

      {/* Non-printable Top Control Bar */}
      <div className="gg-no-print sticky top-0 z-30 border-b border-slate-700/80 bg-[#0F1B33] px-4 py-3 text-white shadow-md sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBBF24] text-[#0F1B33]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-white">
                DIN-A4 Druck- &amp; PDF-Vorschau · {plan.exerciseTitle}
              </p>
              <p className="text-xs text-slate-300 tabular-nums">
                {plan.totalTasks} Aufgaben · {plan.studentPages.length}{' '}
                {plan.studentPages.length === 1 ? 'Schülerblatt' : 'Schülerblätter'} +{' '}
                {plan.solutionPages.length}{' '}
                {plan.solutionPages.length === 1
                  ? 'Separates Lösungsblatt'
                  : 'Separate Lösungsblätter'}{' '}
                ({plan.totalPages} DIN-A4-Seiten)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="worksheet-trigger-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Jetzt drucken / Als PDF speichern</span>
            </button>
            <button
              type="button"
              data-testid="worksheet-close-preview-btn"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Schließen</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rendered DIN-A4 Pages (Screen Preview = Realistic 210mm x 297mm sheets, Print = Exact A4 Portrait) */}
      <div className="gg-personal-sheet-stack mx-auto flex flex-col items-center gap-6 px-3 py-6 sm:px-6 print:block print:p-0">
        {/* ================= STUDENT SHEETS (MAX 25 TASKS PER SHEET) ================= */}
        {plan.studentPages.map((sheet) => (
          <section
            key={`student-${sheet.pageNumber}`}
            data-testid={`worksheet-student-page-${sheet.sheetIndex}`}
            aria-label={`Schülerblatt Seite ${sheet.pageNumber} von ${sheet.totalPages}`}
            className="gg-personal-a4-page relative flex w-full max-w-[210mm] min-h-[297mm] flex-col justify-between overflow-hidden rounded-sm border border-slate-300 bg-white px-[14mm] py-[12mm] text-[#0f172a] shadow-2xl"
          >
            {/* Filigree Centered GoGermany Watermark (310px, opacity 0.08) */}
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              className="gg-watermark-img pointer-events-none select-none absolute left-1/2 top-1/2 z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
              style={{
                opacity: 0.08,
                printColorAdjust: 'exact',
                WebkitPrintColorAdjust: 'exact',
              }}
            />

            {/* Main Foreground Content */}
            <div className="relative z-10 flex flex-1 flex-col">
              {/* Schwarz-Rot-Gold GoGermany Brand Accent Strip */}
              <div
                className="mb-2.5 grid h-[3px] w-full grid-cols-3"
                aria-hidden="true"
                style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
              >
                <span style={{ backgroundColor: '#0f172a' }} />
                <span style={{ backgroundColor: '#C81E1E' }} />
                <span style={{ backgroundColor: '#FBBF24' }} />
              </div>

              {/* Top Header */}
              <header
                className="flex items-start justify-between gap-4 pb-2.5"
                style={{ borderBottom: '2.5px solid #0f172a' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={LOGO_SRC}
                    alt="GoGermany Logo — Prof. Khalid"
                    className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
                    style={{
                      border: '2px solid #b45309',
                      printColorAdjust: 'exact',
                      WebkitPrintColorAdjust: 'exact',
                    }}
                  />
                  <div className="min-w-0">
                    <p
                      className="text-[7.6pt] font-extrabold uppercase tracking-[0.03em] leading-tight whitespace-nowrap"
                      style={{ color: '#b45309' }}
                    >
                      {WORKSHEET_HEADER_BRAND}
                    </p>
                    <h1
                      className="mt-0.5 font-display font-extrabold leading-tight tracking-tight"
                      style={{ color: '#0f172a', fontSize: '16pt' }}
                    >
                      {plan.exerciseTitle}
                    </h1>
                    {plan.studentPages.length > 1 && (
                      <p className="mt-0.5 text-[8.5pt] font-semibold text-slate-600 tabular-nums">
                        Blatt {sheet.sheetIndex} · Aufgaben {sheet.startTaskNumber}–{sheet.endTaskNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 space-y-2 pt-0.5 text-right text-[9.5pt] font-semibold text-[#0f172a]">
                  <div className="whitespace-nowrap">
                    Name:{' '}
                    <span className="inline-block w-[36mm] border-b border-[#0f172a]/80 align-baseline">
                      &nbsp;
                    </span>
                  </div>
                  <div className="whitespace-nowrap">
                    Datum:{' '}
                    <span className="inline-block w-[36mm] border-b border-[#0f172a]/80 align-baseline">
                      &nbsp;
                    </span>
                  </div>
                </div>
              </header>

              {/* Single Once-Only Exercise Instruction Banner (Never Repeated on Numbered Items 1..N) */}
              <div
                data-testid={`worksheet-student-instruction-${sheet.sheetIndex}`}
                className="gg-instruction-box mt-2.5 rounded-[3px] border border-slate-300 bg-slate-50 px-3 py-1.5 text-[9.5pt] font-bold text-[#0f172a]"
                style={{
                  borderLeft: '3.5px solid #b45309',
                  printColorAdjust: 'exact',
                  WebkitPrintColorAdjust: 'exact',
                }}
              >
                <span className="font-extrabold text-[#b45309] mr-1.5">Aufgabe:</span>
                <span>{plan.instruction}</span>
              </div>

              {/* Compact 25-Task List (Pure German, No Arabic, No Repeated Instructions, No Outer Quotes) */}
              {(() => {
                const isCompactMcSheet = sheet.tasks.some((t) => t.prompt.includes('[ A)'));
                return (
                  <ol
                    data-testid={`worksheet-student-tasks-${sheet.sheetIndex}`}
                    className={`mt-2.5 flex-1 list-none pl-0 text-[#0f172a] ${
                      isCompactMcSheet
                        ? 'space-y-[3px] text-[8.6pt] leading-[1.22]'
                        : 'space-y-[5.5px] text-[9.8pt] leading-[1.34]'
                    }`}
                  >
                    {sheet.tasks.map((task) => (
                      <li
                        key={task.number}
                        className={`flex items-baseline gap-2 border-b border-slate-200/75 break-inside-avoid ${
                          isCompactMcSheet ? 'pb-[3px]' : 'pb-[5px]'
                        }`}
                      >
                        <span className="w-7 shrink-0 text-right font-extrabold text-[#0f172a] tabular-nums">
                          {task.number}.
                        </span>
                        <span className="flex-1 text-[#0f172a]">{task.prompt}</span>
                      </li>
                    ))}
                  </ol>
                );
              })()}
            </div>

            {/* Pinned Sheet Footer */}
            <footer className="relative z-10 mt-3 flex items-center justify-between border-t border-slate-300 pt-2 text-[8.5pt] font-medium text-slate-600">
              <span>{WORKSHEET_FOOTER_BRAND}</span>
              <span className="font-semibold text-[#0f172a] tabular-nums">
                Seite {sheet.pageNumber} von {sheet.totalPages} · Schülerblatt
              </span>
            </footer>
          </section>
        ))}

        {/* ================= SEPARATE SOLUTION SHEET(S) STRICTLY AT THE END ================= */}
        {plan.solutionPages.map((solPage, idx) => (
          <section
            key={`solutions-${solPage.pageNumber}`}
            data-testid={`worksheet-solutions-page-${idx + 1}`}
            aria-label={`Separates Lösungsblatt Seite ${solPage.pageNumber} von ${solPage.totalPages}`}
            className="gg-personal-a4-page gg-personal-solutions-page relative flex w-full max-w-[210mm] min-h-[297mm] flex-col justify-between overflow-visible rounded-sm border border-slate-300 bg-white px-[14mm] py-[12mm] text-[#0f172a] shadow-2xl"
            style={{
              pageBreakBefore: 'always',
              breakBefore: 'page',
            }}
          >
            {/* Filigree Centered GoGermany Watermark (310px, opacity 0.08) */}
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              className="gg-watermark-img pointer-events-none select-none absolute left-1/2 top-1/2 z-0 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
              style={{
                opacity: 0.08,
                printColorAdjust: 'exact',
                WebkitPrintColorAdjust: 'exact',
              }}
            />

            {/* Main Foreground Content */}
            <div className="relative z-10 flex flex-1 flex-col">
              {/* Schwarz-Rot-Gold GoGermany Brand Accent Strip */}
              <div
                className="mb-2.5 grid h-[3px] w-full grid-cols-3"
                aria-hidden="true"
                style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
              >
                <span style={{ backgroundColor: '#0f172a' }} />
                <span style={{ backgroundColor: '#C81E1E' }} />
                <span style={{ backgroundColor: '#FBBF24' }} />
              </div>

              {/* Same Official Header for Separate Solution Sheet */}
              <header
                className="flex items-start justify-between gap-4 pb-2.5"
                style={{ borderBottom: '2.5px solid #0f172a' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={LOGO_SRC}
                    alt="GoGermany Logo — Prof. Khalid"
                    className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
                    style={{
                      border: '2px solid #b45309',
                      printColorAdjust: 'exact',
                      WebkitPrintColorAdjust: 'exact',
                    }}
                  />
                  <div className="min-w-0">
                    <p
                      className="text-[8.5pt] font-extrabold uppercase tracking-[0.04em] leading-tight"
                      style={{ color: '#b45309' }}
                    >
                      {WORKSHEET_HEADER_BRAND}
                    </p>
                    <h2
                      className="mt-0.5 font-display font-extrabold leading-tight tracking-tight"
                      style={{ color: '#0f172a', fontSize: '15.5pt' }}
                    >
                      Separates Lösungsblatt (Übungen {solPage.startTaskNumber}–{solPage.endTaskNumber})
                    </h2>
                    <p className="mt-0.5 text-[8.5pt] font-semibold text-slate-600 truncate">
                      {plan.exerciseTitle}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 pt-1 text-right">
                  <p className="text-[9.5pt] font-extrabold text-[#0f172a] whitespace-nowrap">
                    Prof. Khalid · Lehrerausgabe
                  </p>
                  <p className="mt-0.5 text-[8pt] font-semibold text-slate-500 whitespace-nowrap">
                    Mit konkreter Begründung (DE + AR) · www.gogermany.club
                  </p>
                </div>
              </header>

              {/* Dark Section Bar */}
              <div
                className="gg-solutions-bar mt-3 rounded-[4px] px-3.5 py-2 text-[9.5pt] font-extrabold tracking-wide text-white flex flex-wrap items-center justify-between gap-2"
                style={{
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  printColorAdjust: 'exact',
                  WebkitPrintColorAdjust: 'exact',
                }}
              >
                <span>
                  Lösungen &amp; konkrete Begründungen ({solPage.startTaskNumber}–{solPage.endTaskNumber})
                </span>
                {exercise.qualitySummary?.badgeLabel && (
                  <span className="text-[8pt] font-bold text-[#FBBF24] whitespace-nowrap">
                    ✓ {exercise.qualitySummary.badgeLabel}
                  </span>
                )}
              </div>

              {/* Clean Two-Column Numbered Solutions Grid (1fr 1fr) with Individualized DE + AR/Darija Reasons */}
              {(() => {
                const isDense = solPage.tasks.length > 25;
                return (
                  <div
                    data-testid={`worksheet-solutions-grid-${idx + 1}`}
                    className={`mt-3 grid gap-x-5 ${
                      isDense
                        ? 'gap-y-1.5 text-[8pt] leading-[1.2]'
                        : 'gap-y-2 text-[9.2pt] leading-[1.3]'
                    }`}
                    style={{ gridTemplateColumns: '1fr 1fr' }}
                  >
                    {solPage.tasks.map((task) => (
                      <div
                        key={task.number}
                        data-testid={`worksheet-solution-item-${task.number}`}
                        className={`flex items-start gap-2 border-b border-slate-200 break-inside-avoid ${
                          isDense ? 'pb-1' : 'pb-1.5'
                        }`}
                      >
                        <span className="w-6 shrink-0 text-right font-extrabold text-[#0f172a] tabular-nums">
                          {task.number}.
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <span className="block font-bold text-[#0f172a]">
                            {task.solution}
                          </span>
                          {task.explanation && (
                            <span
                              data-testid={`solution-explanation-${task.number}`}
                              className={`block text-slate-700 ${
                                isDense ? 'text-[6.8pt] leading-[1.16]' : 'text-[7.6pt] leading-[1.24]'
                              }`}
                            >
                              {task.explanation}
                            </span>
                          )}
                          {task.explanationAr && (
                            <span
                              dir="rtl"
                              data-testid={`solution-explanation-ar-${task.number}`}
                              className={`block text-right font-medium text-[#92400e] ${
                                isDense ? 'text-[6.6pt] leading-[1.16]' : 'text-[7.4pt] leading-[1.22]'
                              }`}
                            >
                              {task.explanationAr}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}

              {/* Compact Color-Coded GoGermany Grammar Table on Solution Sheet (for 10–15 task sets where ample vertical space remains) */}
              {exercise.bilingualRule?.table && solPage.tasks.length <= 15 && (
                <div className="mt-4 rounded-[4px] border border-slate-300 overflow-hidden break-inside-avoid">
                  <div
                    className="px-3 py-1.5 text-[8.5pt] font-extrabold text-white"
                    style={{
                      backgroundColor: '#991B1B',
                      printColorAdjust: 'exact',
                      WebkitPrintColorAdjust: 'exact',
                    }}
                  >
                    {exercise.bilingualRule.table.title}
                  </div>
                  <table className="w-full border-collapse text-left text-[7.8pt]">
                    <thead>
                      <tr style={{ backgroundColor: '#fef3c7', printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}>
                        {exercise.bilingualRule.table.headers.map((h) => (
                          <th key={h} className="border-b border-slate-300 px-2.5 py-1 font-extrabold text-[#0f172a]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {exercise.bilingualRule.table.rows.slice(0, 4).map((r, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                          {r.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`border-b border-slate-200 px-2.5 py-1 ${
                                cIdx === 0 ? 'font-bold text-[#0f172a]' : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Pinned Solution Sheet Footer */}
            <footer className="relative z-10 mt-4 flex items-center justify-between border-t border-slate-300 pt-2 text-[8.5pt] font-medium text-slate-600">
              <span>{WORKSHEET_FOOTER_BRAND}</span>
              <span className="font-semibold text-[#0f172a] tabular-nums">
                Seite {solPage.pageNumber} von {solPage.totalPages} · Separates Lösungsblatt
              </span>
            </footer>
          </section>
        ))}
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(content, document.body);
}
