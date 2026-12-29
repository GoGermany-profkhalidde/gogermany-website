import { FileCheck2, FileText, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { OesdB2ModelTest, OesdB2SkillId } from '../../types/oesdB2ModelTests';

interface OesdB2PrintModalProps {
  test: OesdB2ModelTest;
  initialSkill: OesdB2SkillId;
  onClose: () => void;
}

type PrintScope = OesdB2SkillId | 'all';

const SCOPE_LABELS: Record<PrintScope, string> = {
  lesen: 'Leseverstehen',
  hoeren: 'Hörverstehen',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  all: 'Gesamter Test (alle 4 Teile)',
};

export function OesdB2PrintModal({
  test,
  initialSkill,
  onClose,
}: OesdB2PrintModalProps) {
  const [scope, setScope] = useState<PrintScope>(initialSkill);
  const [includeSolutionsPage, setIncludeSolutionsPage] = useState<boolean>(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('gg-printing-oesd-b2-sheet');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    document.body.classList.add('gg-printing-oesd-b2-sheet');
    const cleanup = () => {
      document.body.classList.remove('gg-printing-oesd-b2-sheet');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove('gg-printing-oesd-b2-sheet');
      }, 1000);
    }, 80);
  };

  const formattedDate = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const showLesen = scope === 'lesen' || scope === 'all';
  const showHoeren = scope === 'hoeren' || scope === 'all';
  const showSchreiben = scope === 'schreiben' || scope === 'all';
  const showSprechen = scope === 'sprechen' || scope === 'all';
  const hasObjectiveSolutions = showLesen || showHoeren;

  const renderClozeBlankParagraph = (paragraph: string) => {
    const parts = paragraph.split(/(\{\{\d+\}\})/g);
    return parts.map((segment, idx) => {
      const match = /^\{\{(\d+)\}\}$/.exec(segment);
      if (!match) return <span key={idx}>{segment}</span>;
      return (
        <span
          key={idx}
          className="inline-block border-b border-black px-2 mx-0.5 font-mono text-xs"
        >
          __________ ({match[1]})
        </span>
      );
    });
  };

  const modalContent = (
    <div
      id="gg-oesd-b2-print-root"
      data-testid="oesd-b2-print-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Druck- und Lösungsblatt ${test.title}`}
      className="fixed inset-0 z-[125] bg-slate-900/70 overflow-y-auto print:static print:inset-auto print:bg-white print:overflow-visible"
    >
      <style>{`
        .gg-b2-print-watermark {
          display: flex;
          position: absolute;
          inset: 0;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .gg-b2-print-watermark-text {
          font-size: 44pt;
          font-weight: 800;
          letter-spacing: 0.16em;
          color: rgba(0, 0, 0, 0.055);
          transform: rotate(-30deg);
          text-transform: uppercase;
          white-space: nowrap;
          user-select: none;
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 13mm 14mm;
          }
          body.gg-printing-oesd-b2-sheet > *:not(#gg-oesd-b2-print-root) {
            display: none !important;
          }
          body.gg-printing-oesd-b2-sheet,
          body.gg-printing-oesd-b2-sheet html {
            background: #ffffff !important;
            color: #000000 !important;
            overflow: visible !important;
          }
          #gg-oesd-b2-print-root {
            position: static !important;
            inset: auto !important;
            background: #ffffff !important;
            padding: 0 !important;
            overflow: visible !important;
            filter: grayscale(100%) contrast(1.08) !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #gg-oesd-b2-print-root * {
            color: #000000 !important;
            border-color: #1f2937 !important;
            background-color: transparent !important;
            box-shadow: none !important;
          }
          .gg-b2-print-watermark {
            position: fixed !important;
            inset: 0 !important;
            z-index: 0 !important;
          }
          .gg-b2-print-watermark-text {
            color: rgba(0, 0, 0, 0.065) !important;
          }
          .gg-b2-print-sheet {
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            max-width: none !important;
          }
          .gg-b2-solution-page-break {
            break-before: page !important;
            page-break-before: always !important;
            margin-top: 0 !important;
          }
          .gg-b2-avoid-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* Screen-only toolbar */}
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-[#0F2B5B] text-white shadow-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="h-5 w-5 text-[#FDE68A] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                Druck- &amp; Lösungsblatt (Schwarz-Weiß · gogermany.club)
              </p>
              <h2 className="text-sm sm:text-base font-extrabold text-white truncate">
                {test.title} · {SCOPE_LABELS[scope]}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Druckbereich auswählen"
              value={scope}
              onChange={(e) => setScope(e.target.value as PrintScope)}
              className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <option value="lesen" className="text-slate-900">
                Nur Leseverstehen
              </option>
              <option value="hoeren" className="text-slate-900">
                Nur Hörverstehen
              </option>
              <option value="schreiben" className="text-slate-900">
                Nur Schreiben
              </option>
              <option value="sprechen" className="text-slate-900">
                Nur Sprechen
              </option>
              <option value="all" className="text-slate-900">
                Gesamter Modelltest (4 Teile)
              </option>
            </select>

            <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer">
              <input
                type="checkbox"
                checked={includeSolutionsPage}
                onChange={(e) => setIncludeSolutionsPage(e.target.checked)}
                className="accent-[#D4AF37]"
              />
              <span>Separate Lösungsseite</span>
            </label>

            <button
              type="button"
              data-testid="oesd-b2-print-trigger-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Jetzt drucken (SW)</span>
            </button>

            <button
              type="button"
              aria-label="Druckansicht schließen"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 p-1.5 text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Pure Black & White A4 Sheet Preview */}
      <div className="max-w-4xl mx-auto my-6 px-4 print:my-0 print:px-0">
        <div className="gg-b2-print-sheet relative bg-white text-black border border-slate-300 rounded-xl shadow-lg p-8 sm:p-10 space-y-8 overflow-hidden">
          {/* Subtle GoGermany.club watermark */}
          <div className="gg-b2-print-watermark" aria-hidden="true">
            <span className="gg-b2-print-watermark-text">GoGermany.club</span>
          </div>

          <div className="relative z-10 space-y-8">
            {/* B&W Worksheet Header */}
            <header className="border-b-2 border-black pb-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest">
                  GoGermany.club · Prüfungstraining Deutsch B2
                </p>
                <h1 className="text-2xl font-extrabold mt-1">
                  {test.title} – {SCOPE_LABELS[scope]}
                </h1>
                <p className="text-xs mt-1">{test.subtitle}</p>
              </div>
              <div className="text-right text-xs space-y-0.5">
                <p className="font-bold">Datum: {formattedDate}</p>
                <p>Name: __________________________</p>
                <p className="text-[11px]">www.gogermany.club</p>
              </div>
            </header>

            {/* LESEVERSTEHEN */}
            {showLesen && (
              <section className="space-y-6">
                <div className="border-b border-black pb-2 flex items-baseline justify-between">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide">
                    Leseverstehen ({test.reading.totalPoints} Punkte)
                  </h2>
                  <span className="text-xs font-semibold">{test.reading.durationLabel}</span>
                </div>

                {/* Lesen Aufgabe 1 */}
                <div className="space-y-3">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 1 ({test.reading.task1.points} Punkte) – Multiple Choice
                  </h3>
                  <p className="text-xs italic">{test.reading.task1.instructions}</p>
                  <div className="border border-black p-4 space-y-2 text-xs leading-relaxed">
                    <p className="text-base font-extrabold">{test.reading.task1.articleTitle}</p>
                    {test.reading.task1.articleSubtitle && (
                      <p className="italic font-semibold">{test.reading.task1.articleSubtitle}</p>
                    )}
                    {test.reading.task1.articleSections.map((sec, sIdx) => (
                      <div key={sIdx} className="space-y-1.5 pt-1">
                        {sec.heading && <p className="font-bold">{sec.heading}</p>}
                        {sec.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2.5">
                    {test.reading.task1.questions.map((q) => (
                      <div key={q.number} className="gg-b2-avoid-break text-xs space-y-1">
                        <p className="font-bold">
                          {q.number}. {q.prompt}
                        </p>
                        <div className="pl-4 space-y-0.5">
                          {(['A', 'B', 'C'] as const).map((opt) => (
                            <p key={opt}>
                              [ ] {opt}: {q.options[opt]}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesen Aufgabe 2 */}
                <div className="space-y-3 pt-3 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 2 ({test.reading.task2.points} Punkte) – Überschriftenzuordnung
                  </h3>
                  <p className="text-xs italic">{test.reading.task2.instructions}</p>
                  <div className="border border-black p-3 space-y-1 text-xs">
                    {test.reading.task2.headings.map((h) => (
                      <p key={h.letter}>
                        <strong>{h.letter}:</strong> {h.text}
                      </p>
                    ))}
                  </div>
                  <div className="space-y-2.5 text-xs">
                    {test.reading.task2.texts.map((t) => (
                      <div key={t.number} className="gg-b2-avoid-break border border-black/60 p-3">
                        <p className="font-bold mb-1">
                          Text {t.number} — Passende Überschrift: [ ____ ]
                        </p>
                        <p className="leading-relaxed">{t.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesen Aufgabe 3 */}
                <div className="space-y-2.5 pt-3 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 3 ({test.reading.task3.points} Punkte) – Wortteile ergänzen (max. 3 Buchstaben)
                  </h3>
                  <p className="text-xs italic">
                    {test.reading.task3.situation} {test.reading.task3.instructions}
                  </p>
                  <div className="border border-black p-4 text-xs font-mono space-y-1">
                    <p className="font-sans font-bold text-sm pb-2">
                      {test.reading.task3.articleHeadingPrefix}
                      <span className="underline">{test.reading.task3.articleHeadingExampleGap}</span>
                    </p>
                    {test.reading.task3.lines.map((line, idx) => (
                      <div key={idx} className="flex items-baseline justify-between gap-2">
                        <span>{line.textBeforeGap}</span>
                        {line.gapNumber !== null && (
                          <span className="shrink-0">
                            ({line.gapNumber}) _________{line.trailingPunctuation ?? ''}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesen Aufgabe 4 */}
                <div className="space-y-2.5 pt-3 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 4 ({test.reading.task4.points} Punkte) – Lückentext / Brief
                  </h3>
                  <p className="text-xs italic">
                    {test.reading.task4.situation} {test.reading.task4.instructions}
                  </p>
                  <div className="border border-black p-4 text-xs leading-relaxed space-y-2">
                    <p className="font-semibold">{test.reading.task4.salutation}</p>
                    {test.reading.task4.paragraphs.map((p, idx) => (
                      <p key={idx}>{renderClozeBlankParagraph(p)}</p>
                    ))}
                    <p className="pt-2">{test.reading.task4.closing}</p>
                    <p className="font-bold">
                      {test.reading.task4.signatureName} · {test.reading.task4.signatureOrg}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* HÖRVERSTEHEN */}
            {showHoeren && (
              <section className="space-y-6">
                <div className="border-b border-black pb-2 flex items-baseline justify-between">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide">
                    Hörverstehen ({test.listening.totalPoints} Punkte)
                  </h2>
                  <span className="text-xs font-semibold">{test.listening.durationLabel}</span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 1 ({test.listening.task1.points} Punkte) – Richtig / Falsch
                  </h3>
                  <p className="text-xs italic">
                    {test.listening.task1.situation} {test.listening.task1.instructions}
                  </p>
                  <table className="w-full border-collapse border border-black text-xs">
                    <thead>
                      <tr>
                        <th className="border border-black px-2 py-1 text-left w-10">Nr.</th>
                        <th className="border border-black px-2 py-1 text-left">Aussage</th>
                        <th className="border border-black px-2 py-1 text-center w-12">R</th>
                        <th className="border border-black px-2 py-1 text-center w-12">F</th>
                      </tr>
                    </thead>
                    <tbody>
                      {test.listening.task1.statements.map((st) => (
                        <tr key={st.number}>
                          <td className="border border-black px-2 py-1 font-bold">{st.number}</td>
                          <td className="border border-black px-2 py-1">{st.statement}</td>
                          <td className="border border-black px-2 py-1 text-center">[ ]</td>
                          <td className="border border-black px-2 py-1 text-center">[ ]</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 2 ({test.listening.task2.points} Punkte) – Tabelle ausfüllen
                  </h3>
                  <p className="text-xs italic">
                    {test.listening.task2.situation} {test.listening.task2.instructions}
                  </p>
                  <table className="w-full border-collapse border border-black text-xs">
                    <thead>
                      <tr>
                        <th className="border border-black px-2 py-1.5 text-left">Kriterium</th>
                        {test.listening.task2.columns.map((col) => (
                          <th key={col} className="border border-black px-2 py-1.5 text-left">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {test.listening.task2.rows.map((row) => (
                        <tr key={row.id}>
                          <td className="border border-black px-2 py-1.5 font-bold">{row.label}</td>
                          {row.cells.map((cell, cIdx) => (
                            <td key={cIdx} className="border border-black px-2 py-1.5 align-top">
                              {cell.kind === 'text' && (
                                <span>
                                  {cell.prefix ? `${cell.prefix} ` : ''}________
                                  {cell.suffix ? ` ${cell.suffix}` : ''}
                                </span>
                              )}
                              {cell.kind === 'range' && (
                                <span>
                                  {cell.prefix ? `${cell.prefix} ` : ''}
                                  {cell.rangeStartPrefix ? `${cell.rangeStartPrefix} ` : ''}_____{' '}
                                  {cell.rangeSeparator ?? '–'} _____
                                </span>
                              )}
                              {(cell.kind === 'checkboxes' || cell.kind === 'radio') && (
                                <div className="space-y-0.5">
                                  {(cell.options ?? []).map((opt) => (
                                    <div key={opt}>[ ] {opt}</div>
                                  ))}
                                </div>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* SCHREIBEN */}
            {showSchreiben && (
              <section className="space-y-5">
                <div className="border-b border-black pb-2 flex items-baseline justify-between">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide">
                    Schreiben ({test.writing.totalPoints} Punkte)
                  </h2>
                  <span className="text-xs font-semibold">{test.writing.durationLabel}</span>
                </div>

                <div className="gg-b2-avoid-break space-y-2 text-xs">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 1 ({test.writing.task1.points} Punkte) – Formeller Brief / Beschwerde
                  </h3>
                  <p className="italic">{test.writing.task1.situation}</p>
                  <div className="border border-black p-3 space-y-1.5">
                    <p className="font-bold text-sm">{test.writing.task1.adTitle}</p>
                    {test.writing.task1.adBodyParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {test.writing.task1.adBullets && (
                      <ul className="list-disc pl-5 space-y-0.5">
                        {test.writing.task1.adBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                    <div className="pt-1 border-t border-black/40">
                      {test.writing.task1.adFooterLines.map((l, i) => (
                        <p key={i} className="font-semibold">
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                  <p className="font-bold pt-1">Randnotizen (alle 4 Punkte einbauen):</p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    {test.writing.task1.marginNotes.map((mn, i) => (
                      <li key={i}>
                        <strong>{mn.note}</strong> ({mn.relatesTo})
                      </li>
                    ))}
                  </ul>
                  <p className="italic">{test.writing.task1.instructions}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-black/40 text-xs">
                  <h3 className="text-sm font-extrabold">
                    Aufgabe 2 ({test.writing.task2.points} Punkte) – Meinungsäußerung (Variante A, B oder C)
                  </h3>
                  <p className="italic">{test.writing.task2.instructions}</p>
                  {test.writing.task2.variants.map((v) => (
                    <div key={v.id} className="gg-b2-avoid-break border border-black p-3 space-y-1.5">
                      <p className="font-bold">
                        Variante {v.id}: {v.topicTitle}
                      </p>
                      <p>{v.promptIntro}</p>
                      <div className="pl-3 border-l-2 border-black space-y-1">
                        {v.stimulusQuotes.map((q, i) => (
                          <p key={i} className="italic">
                            {q}
                          </p>
                        ))}
                      </div>
                      <ul className="list-disc pl-5">
                        {v.bulletPoints.map((bp, i) => (
                          <li key={i}>{bp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SPRECHEN */}
            {showSprechen && (
              <section className="space-y-5">
                <div className="border-b border-black pb-2 flex items-baseline justify-between">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide">
                    Sprechen ({test.speaking.totalPoints} Punkte)
                  </h2>
                  <span className="text-xs font-semibold">{test.speaking.durationLabel}</span>
                </div>

                <div className="gg-b2-avoid-break text-xs space-y-1.5">
                  <h3 className="text-sm font-extrabold">
                    {test.speaking.task1.title} ({test.speaking.task1.durationLabel})
                  </h3>
                  <p>{test.speaking.task1.situation}</p>
                  <ul className="list-disc pl-5">
                    {test.speaking.task1.bulletPoints.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="gg-b2-avoid-break text-xs space-y-2 pt-2 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    {test.speaking.task2.title} ({test.speaking.task2.durationLabel})
                  </h3>
                  <p>{test.speaking.task2.instructions}</p>
                  <ul className="list-disc pl-5">
                    {test.speaking.task2.bulletPoints.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {test.speaking.task2.images.map((img) => (
                      <figure key={img.id} className="border border-black p-1.5 text-center">
                        <img
                          src={img.imageUrl}
                          alt={img.altText}
                          className="w-full h-36 object-cover grayscale"
                        />
                        <figcaption className="text-[11px] font-bold mt-1">
                          {img.label}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                <div className="gg-b2-avoid-break text-xs space-y-2 pt-2 border-t border-black/40">
                  <h3 className="text-sm font-extrabold">
                    {test.speaking.task3.title} ({test.speaking.task3.durationLabel}) – Thema: „
                    {test.speaking.task3.topicTitle}“
                  </h3>
                  <p>{test.speaking.task3.situation}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {test.speaking.task3.opinions.map((op, i) => (
                      <div key={i} className="border border-black p-3 space-y-1">
                        {op.heading && <p className="font-bold">{op.heading}</p>}
                        <p className="leading-relaxed">{op.text}</p>
                        <p className="font-bold text-right">— {op.authorLabel}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* SEPARATE LÖSUNGSSEITE (page-break-before: always) */}
            {includeSolutionsPage && (
              <section
                data-testid="oesd-b2-print-solutions-page"
                className="gg-b2-solution-page-break pt-8 border-t-4 border-double border-black space-y-5"
              >
                <div className="border-b-2 border-black pb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest">
                        Separates Lösungsblatt · GoGermany.club
                      </p>
                      <h2 className="text-xl font-extrabold">
                        Offizielle Lösungen – {test.title}
                      </h2>
                    </div>
                  </div>
                  <span className="text-xs font-bold">www.gogermany.club</span>
                </div>

                {showLesen && (
                  <div className="space-y-3 text-xs">
                    <h3 className="text-sm font-extrabold uppercase border-b border-black pb-1">
                      Leseverstehen – Lösungsschlüssel
                    </h3>
                    <p>
                      <strong>Aufgabe 1:</strong>{' '}
                      {test.reading.task1.questions
                        .map((q) => `${q.number}: ${q.correctOption}`)
                        .join(' · ')}
                    </p>
                    <p>
                      <strong>Aufgabe 2:</strong>{' '}
                      {test.reading.task2.texts
                        .map((t) => `${t.number}: ${t.correctHeading}`)
                        .join(' · ')}
                    </p>
                    <p className="leading-relaxed">
                      <strong>Aufgabe 3 (Wortteile max. 3 Buchstaben):</strong>{' '}
                      {test.reading.task3.lines
                        .filter((l) => l.gapNumber !== null)
                        .map((l) => `(${l.gapNumber}) ${l.officialFragment} [${l.officialFullWord}]`)
                        .join(', ')}
                    </p>
                    <p className="leading-relaxed">
                      <strong>Aufgabe 4 (Lückentext):</strong>{' '}
                      {test.reading.task4.gaps
                        .map((g) => `(${g.number}) ${g.officialAnswerDisplay}`)
                        .join(', ')}
                    </p>
                  </div>
                )}

                {showHoeren && (
                  <div className="space-y-3 text-xs pt-2">
                    <h3 className="text-sm font-extrabold uppercase border-b border-black pb-1">
                      Hörverstehen – Lösungsschlüssel
                    </h3>
                    <p>
                      <strong>Aufgabe 1 (R/F):</strong>{' '}
                      {test.listening.task1.statements
                        .map((st) => `${st.number}: ${st.correctAnswer}`)
                        .join(' · ')}
                    </p>
                    <div>
                      <p className="font-bold mb-1.5">Aufgabe 2 (Ausgefüllte Lösungstabelle):</p>
                      <table className="w-full border-collapse border border-black text-xs">
                        <thead>
                          <tr>
                            <th className="border border-black px-2 py-1 text-left">Kriterium</th>
                            {test.listening.task2.columns.map((col) => (
                              <th key={col} className="border border-black px-2 py-1 text-left">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {test.listening.task2.rows.map((row) => (
                            <tr key={row.id}>
                              <td className="border border-black px-2 py-1 font-bold">{row.label}</td>
                              {row.cells.map((cell, cIdx) => (
                                <td key={cIdx} className="border border-black px-2 py-1">
                                  {cell.officialDisplay}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {!hasObjectiveSolutions && (
                  <div className="space-y-2 text-xs">
                    <h3 className="text-sm font-extrabold uppercase border-b border-black pb-1">
                      Bewertungshinweise (Schreiben / Sprechen)
                    </h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {test.writing.task1.modelGuidancePoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                      <li>
                        ÖSD-B2-Bewertungskriterien: Aufgabenerfüllung, Textaufbau/Kohärenz,
                        Wortschatz-Spektrum und grammatische Korrektheit.
                      </li>
                    </ul>
                  </div>
                )}

                <footer className="pt-4 border-t border-black flex items-center justify-between text-[11px]">
                  <span>GoGermany.club · ÖSD Zertifikat B2 Prüfungsvorbereitung</span>
                  <span>{test.title} · Lösungsblatt</span>
                </footer>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
