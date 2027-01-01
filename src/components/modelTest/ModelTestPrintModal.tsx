import { Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type {
  ModelTestOverallEvaluation,
  UnifiedModelTestSpec,
} from '../../utils/reusableModelTestLogic';

interface ModelTestPrintModalProps {
  modelTest: UnifiedModelTestSpec;
  evaluation: ModelTestOverallEvaluation;
  onClose: () => void;
}

export function ModelTestPrintModal({
  modelTest,
  evaluation,
  onClose,
}: ModelTestPrintModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handlePrint = () => {
    document.body.classList.add('gg-printing-reusable-model-test');
    const cleanup = () => {
      document.body.classList.remove('gg-printing-reusable-model-test');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(cleanup, 1000);
    }, 80);
  };

  const formattedDate = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const modal = (
    <div
      id="gg-reusable-model-test-print-root"
      data-testid="reusable-model-test-print-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Druck- & Lösungsblatt: ${modelTest.titleDe}`}
      className="fixed inset-0 z-[130] bg-slate-900/75 overflow-y-auto print:static print:inset-auto print:bg-white print:overflow-visible"
    >
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 13mm 14mm; }
          body.gg-printing-reusable-model-test > *:not(#gg-reusable-model-test-print-root) {
            display: none !important;
          }
          body.gg-printing-reusable-model-test,
          body.gg-printing-reusable-model-test html {
            background: #ffffff !important;
            color: #000000 !important;
            overflow: visible !important;
          }
          #gg-reusable-model-test-print-root {
            position: static !important;
            inset: auto !important;
            background: #ffffff !important;
            padding: 0 !important;
            filter: grayscale(100%) contrast(1.08) !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #gg-reusable-model-test-print-root * {
            color: #000000 !important;
            border-color: #222222 !important;
            background-color: transparent !important;
            box-shadow: none !important;
          }
          .gg-model-print-break {
            break-before: page !important;
            page-break-before: always !important;
          }
        }
      `}</style>

      {/* Screen-Only Toolbar */}
      <div className="sticky top-0 z-10 bg-[#0F2B5B] text-white border-b border-white/15 print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FDE68A]">
              GoGermany.club · Schwarz-Weiß-Druckansicht
            </p>
            <h2 className="font-display text-sm sm:text-base font-extrabold truncate">
              {modelTest.titleDe} ({modelTest.variantLabelDe}) — Arbeits- &amp; Lösungsblatt
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="reusable-model-test-print-trigger"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Als PDF / SW drucken</span>
            </button>
            <button
              type="button"
              aria-label="Druckansicht schließen"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Printable Monochrome Sheet */}
      <div className="max-w-4xl mx-auto my-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8 text-slate-900 print:my-0 print:border-0 print:rounded-none print:p-0">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-4 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold text-slate-600">
            <span>gogermany.club · Prüfungsnaher Probetest</span>
            <span>Datum: {formattedDate}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-950">
            {modelTest.titleDe} — {modelTest.variantLabelDe}
          </h1>
          <p className="text-sm text-slate-700">
            {modelTest.officialReferenceDe} · Gesamtzeit: ca. {modelTest.totalDurationMinutes} Min.
            · 60-%-Orientierung
          </p>
          <div className="grid grid-cols-3 gap-4 pt-2 text-xs font-semibold text-slate-700">
            <div className="border-b border-slate-400 pb-1">Name:</div>
            <div className="border-b border-slate-400 pb-1">Kurs / Gruppe:</div>
            <div className="border-b border-slate-400 pb-1 tabular-nums">
              Ergebnis: {evaluation.overallPercent}% (Ziel ≥ 60%)
            </div>
          </div>
        </header>

        {/* LESEN */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold border-b border-slate-300 pb-1">
            1. Lesen ({modelTest.moduleDurationsMin.lesen} Min.)
          </h2>
          {modelTest.readingParts.map((part) => (
            <div key={part.id} className="space-y-2.5 border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-extrabold text-slate-700">{part.title}</p>
              <p className="text-xs text-slate-600">{part.instruction}</p>
              <div className="space-y-1.5 text-sm leading-relaxed">
                <p className="font-bold">{part.textHeading}</p>
                {part.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <ol className="space-y-2 pt-2 text-sm">
                {part.questions.map((q) => (
                  <li key={q.id} className="space-y-1">
                    <p className="font-semibold">
                      {q.number}. {q.prompt}
                    </p>
                    <p className="text-xs text-slate-600">
                      {q.options.map((opt) => `[ ] ${opt.label}`).join('   ·   ')}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        {/* HÖREN + TRANSKRIPTION */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold border-b border-slate-300 pb-1">
            2. Hören inkl. Transkription ({modelTest.moduleDurationsMin.hoeren} Min.)
          </h2>
          {modelTest.listeningParts.map((part) => (
            <div key={part.id} className="space-y-2.5 border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-extrabold text-slate-700">{part.title}</p>
              <p className="text-xs text-slate-600">{part.situation}</p>
              <div className="border-t border-slate-200 pt-2 space-y-1 text-xs leading-relaxed">
                <p className="font-bold">{part.transcriptTitle}</p>
                {part.transcriptLines.map((line, idx) => (
                  <p key={idx}>
                    <strong>{line.speaker}:</strong> {line.text}
                  </p>
                ))}
              </div>
              <ol className="space-y-2 pt-2 text-sm">
                {part.questions.map((q) => (
                  <li key={q.id} className="space-y-1">
                    <p className="font-semibold">
                      {q.number}. {q.prompt}
                    </p>
                    <p className="text-xs text-slate-600">
                      {q.options.map((opt) => `[ ] ${opt.label}`).join('   ·   ')}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        {/* SCHREIBEN & SPRECHEN */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold border-b border-slate-300 pb-1">
            3. Schreiben ({modelTest.moduleDurationsMin.schreiben} Min.) &amp; 4. Sprechen (
            {modelTest.moduleDurationsMin.sprechen} Min.)
          </h2>
          {modelTest.writingTasks.map((task) => (
            <div key={task.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
              <p className="text-sm font-extrabold">
                Schreiben · {task.title} (Ziel ca. {task.targetWords} Wörter)
              </p>
              <p className="text-xs text-slate-700">{task.situation}</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                {task.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
          {modelTest.speakingParts.map((part) => (
            <div key={part.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
              <p className="text-sm font-extrabold">Sprechen · {part.title}</p>
              <p className="text-xs text-slate-700">{part.situation}</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                {part.bulletPoints.map((bp, idx) => (
                  <li key={idx}>{bp}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* LÖSUNGSBLATT (SEPARATE PRINT PAGE) */}
        <section className="gg-model-print-break space-y-4 border-t-2 border-slate-900 pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold">
              Lösungsblatt &amp; Musterlösungen — {modelTest.titleDe}
            </h2>
            <span className="text-xs font-bold text-slate-600">gogermany.club</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-slate-300 rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-extrabold">Lösungen Lesen</h3>
              <ul className="space-y-1 text-xs">
                {modelTest.readingParts.flatMap((part) =>
                  part.questions.map((q) => (
                    <li key={q.id}>
                      <strong>Aufgabe {q.number}:</strong> {q.correctKey} — {q.explanationDe}
                    </li>
                  ))
                )}
              </ul>
            </div>

            <div className="border border-slate-300 rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-extrabold">Lösungen Hören</h3>
              <ul className="space-y-1 text-xs">
                {modelTest.listeningParts.flatMap((part) =>
                  part.questions.map((q) => (
                    <li key={q.id}>
                      <strong>Aufgabe {q.number}:</strong> {q.correctKey} — {q.explanationDe}
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-extrabold">Musterlösungen Schreiben</h3>
            {modelTest.writingTasks.map((task) => (
              <div key={task.id} className="border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                <p className="text-xs font-bold">{task.title}</p>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800">
                  {task.modelAnswer}
                </pre>
              </div>
            ))}
          </div>

          <footer className="border-t border-slate-300 pt-3 flex items-center justify-between text-[11px] text-slate-600">
            <span>GoGermany — Deutsch lernen mit Prof. Khalid</span>
            <span>https://gogermany.club</span>
          </footer>
        </section>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
