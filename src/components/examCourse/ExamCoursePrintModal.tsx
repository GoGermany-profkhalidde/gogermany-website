import { Printer, X } from 'lucide-react';
import { getLocalExamCoursePack } from '../../data/examCourseLocalContent';
import type { ExamCourseBlueprint } from '../../utils/examCourseInteriorLogic';

interface ExamCoursePrintModalProps {
  blueprint: ExamCourseBlueprint;
  onClose: () => void;
}

export function ExamCoursePrintModal({ blueprint, onClose }: ExamCoursePrintModalProps) {
  const pack = getLocalExamCoursePack(blueprint.provider, blueprint.level);
  const optionLetters = ['A', 'B', 'C'] as const;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Druck- & Lösungsblatt ${blueprint.providerDisplayDe} ${blueprint.level}`}
      data-testid="exam-course-print-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 print:static print:inset-auto print:bg-white print:p-0"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white text-black shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none">
        {/* Screen-only toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2B5B] text-xs font-black text-[#FDE68A]">
              PK
            </span>
            <div>
              <p className="text-sm font-extrabold text-slate-900">
                Schwarz-Weiß-Druck &amp; Lösungsblatt ({blueprint.providerDisplayDe}{' '}
                {blueprint.level})
              </p>
              <p className="text-xs text-slate-600">
                gogermany.club · Optimiert für S/W-Drucker &amp; PDF-Export
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="exam-course-print-execute-btn"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-black px-4 py-2 text-xs font-bold text-white hover:bg-neutral-800 cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Als PDF / S/W drucken</span>
            </button>
            <button
              type="button"
              data-testid="exam-course-print-close-btn"
              onClick={onClose}
              aria-label="Druckansicht schließen"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable monochrome Schwarz-Weiß content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-black bg-white print:overflow-visible print:p-0">
          {/* Header */}
          <header className="border-b-2 border-black pb-4 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold tracking-wider uppercase">
                PK · GoGermany.club · Prüfungs- &amp; Arbeitsblatt (S/W)
              </p>
              <h2 className="text-xl font-black text-black">
                {blueprint.titleDe} ({blueprint.officialName})
              </h2>
              <p className="text-xs text-neutral-700">
                Gesamtzeit: ca. {blueprint.totalDurationMinutes} Min. · Maximalpunkte:{' '}
                {blueprint.totalPoints} Pkt. ·{' '}
                {blueprint.includesSprachbausteine
                  ? 'inkl. Sprachbausteine'
                  : 'ohne Sprachbausteine'}
              </p>
            </div>
            <div className="text-right text-xs leading-relaxed">
              <p className="font-bold">Name: ________________________</p>
              <p>Datum: _______________________</p>
            </div>
          </header>

          {/* 1. Prüfungsübersicht */}
          <section className="space-y-2">
            <h3 className="text-sm font-black uppercase border-b border-black pb-1">
              1. Aufbau, Zeit &amp; Bestehensgrenze
            </h3>
            <p className="text-xs leading-relaxed">{blueprint.passingRuleDe}</p>
            <ul className="list-disc pl-5 text-xs space-y-1">
              {blueprint.accordions[0]?.pointsDe.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          {/* 2. Lesen */}
          <section className="space-y-2">
            <h3 className="text-sm font-black uppercase border-b border-black pb-1">
              2. Lesen · {pack.reading.titleDe}
            </h3>
            <p className="text-xs leading-relaxed border border-black p-3">
              {pack.reading.passageDe}
            </p>
            <div className="space-y-2">
              {pack.reading.questions.map((q, idx) => (
                <div key={q.id} className="text-xs space-y-1">
                  <p className="font-bold">
                    {idx + 1}. {q.promptDe}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pl-3">
                    {q.options.map((opt, oi) => (
                      <p key={opt}>
                        [ ] {optionLetters[oi]}) {opt}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Hören + Transkription */}
          <section className="space-y-2">
            <h3 className="text-sm font-black uppercase border-b border-black pb-1">
              3. Hören + Transkription · {pack.listening.titleDe}
            </h3>
            <p className="text-xs italic">{pack.listening.situationDe}</p>
            <div className="space-y-2">
              {pack.listening.questions.map((q, idx) => (
                <div key={q.id} className="text-xs space-y-1">
                  <p className="font-bold">
                    {idx + 1}. {q.promptDe}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pl-3">
                    {q.options.map((opt, oi) => (
                      <p key={opt}>
                        [ ] {optionLetters[oi]}) {opt}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="border border-dashed border-black p-3 text-xs space-y-1">
              <p className="font-bold">Transkription zum Mitlesen / Vorlesen:</p>
              <p className="whitespace-pre-line leading-relaxed">{pack.listening.transcriptDe}</p>
            </div>
          </section>

          {/* 4. Schreiben & Sprechen */}
          <section className="space-y-2">
            <h3 className="text-sm font-black uppercase border-b border-black pb-1">
              4. Schreiben &amp; Sprechen · Schemata
            </h3>
            <p className="text-xs font-bold">
              Schreiben ({pack.writing.registerDe}): {pack.writing.promptDe}
            </p>
            <ul className="list-disc pl-5 text-xs space-y-0.5">
              {pack.writing.bulletPointsDe.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="text-xs font-bold pt-2">
              Sprechen ({pack.speaking.partLabelDe}): {pack.speaking.promptDe}
            </p>
            <ul className="list-disc pl-5 text-xs space-y-0.5">
              {pack.speaking.usefulPhrasesDe.map((ph) => (
                <li key={ph}>{ph}</li>
              ))}
            </ul>
          </section>

          {/* 5. Wortschatz & D/A/CH + Grammatik */}
          <section className="space-y-2">
            <h3 className="text-sm font-black uppercase border-b border-black pb-1">
              5. Wortschatz &amp; D/A/CH + Grammatik ({pack.grammar.titleDe})
            </h3>
            <table className="w-full border-collapse border border-black text-xs">
              <thead>
                <tr className="bg-neutral-100">
                  <th className="border border-black px-2 py-1 text-left">Begriff</th>
                  <th className="border border-black px-2 py-1 text-left">D/A/CH / Verwendung</th>
                  <th className="border border-black px-2 py-1 text-right">Arabisch</th>
                </tr>
              </thead>
              <tbody>
                {pack.vocabEntries.map((v) => (
                  <tr key={v.termDe}>
                    <td className="border border-black px-2 py-1 font-bold">{v.termDe}</td>
                    <td className="border border-black px-2 py-1">{v.variantDachDe}</td>
                    <td dir="rtl" lang="ar" className="border border-black px-2 py-1 text-right">
                      {v.meaningAr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs pt-1">
              <strong>Grammatik-Regel:</strong> {pack.grammar.ruleDe}
            </p>
            <div className="space-y-1.5">
              {pack.grammar.quiz.map((q, idx) => (
                <p key={q.id} className="text-xs">
                  <strong>G{idx + 1}.</strong> {q.promptDe} (
                  {q.options.map((opt, oi) => `${optionLetters[oi]}) ${opt}`).join(' · ')})
                </p>
              ))}
            </div>
          </section>

          {/* 6. Lösungsblatt (page break on print) */}
          <section className="border-t-2 border-black pt-4 space-y-2 print:break-before-page">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase">
                Lösungsblatt · {blueprint.providerDisplayDe} {blueprint.level}
              </h3>
              <span className="text-xs font-bold">gogermany.club · PK</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="border border-black p-2.5 space-y-1">
                <p className="font-bold underline">Lesen</p>
                {pack.reading.questions.map((q, idx) => (
                  <p key={q.id}>
                    {idx + 1}: <strong>{optionLetters[q.correctIndex]}</strong> — {q.explanationDe}
                  </p>
                ))}
              </div>
              <div className="border border-black p-2.5 space-y-1">
                <p className="font-bold underline">Hören</p>
                {pack.listening.questions.map((q, idx) => (
                  <p key={q.id}>
                    {idx + 1}: <strong>{optionLetters[q.correctIndex]}</strong> — {q.explanationDe}
                  </p>
                ))}
              </div>
              <div className="border border-black p-2.5 space-y-1">
                <p className="font-bold underline">Grammatik</p>
                {pack.grammar.quiz.map((q, idx) => (
                  <p key={q.id}>
                    G{idx + 1}: <strong>{optionLetters[q.correctIndex]}</strong> —{' '}
                    {q.explanationDe}
                  </p>
                ))}
              </div>
            </div>

            <div className="border border-black p-3 text-xs space-y-1">
              <p className="font-bold">Musterlösung Schreiben:</p>
              <p className="whitespace-pre-line leading-relaxed">{pack.writing.modelAnswerDe}</p>
            </div>
          </section>

          <footer className="border-t border-black pt-2 flex items-center justify-between text-[11px] text-neutral-700">
            <span>© GoGermany.club · PK Deutsch-Prüfungstraining</span>
            <span>
              {blueprint.providerDisplayDe} {blueprint.level} · Lokal &amp; sofort druckbereit
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}
