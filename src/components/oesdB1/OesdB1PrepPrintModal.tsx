import { Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  OESD_B1_PREP_DACH_ENTRIES,
  OESD_B1_PREP_GRAMMAR_UNITS,
  OESD_B1_PREP_TRAINING_TRANSCRIPTS,
  OESD_B1_PREP_VOCAB_TOPICS,
  getAllTrainingQuizItems,
} from '../../data/oesdB1PrepTrainingData';
import type { OesdB1PrepModelTest, OesdB1PrepSkillId } from '../../types/oesdB1Prep';

interface OesdB1PrepPrintModalProps {
  mode: 'modelltest' | 'training';
  test?: OesdB1PrepModelTest;
  initialSkill?: OesdB1PrepSkillId;
  onClose: () => void;
}

export function OesdB1PrepPrintModal({
  mode,
  test,
  initialSkill = 'lesen',
  onClose,
}: OesdB1PrepPrintModalProps) {
  const [skillScope, setSkillScope] = useState<OesdB1PrepSkillId | 'all'>(initialSkill);
  const [includeSolutions, setIncludeSolutions] = useState(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('gg-printing-oesd-b1-prep');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    document.body.classList.add('gg-printing-oesd-b1-prep');
    const cleanup = () => {
      document.body.classList.remove('gg-printing-oesd-b1-prep');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove('gg-printing-oesd-b1-prep');
      }, 1000);
    }, 80);
  };

  const formattedDate = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const showLesen = skillScope === 'lesen' || skillScope === 'all';
  const showHoeren = skillScope === 'hoeren' || skillScope === 'all';
  const showSchreiben = skillScope === 'schreiben' || skillScope === 'all';
  const showSprechen = skillScope === 'sprechen' || skillScope === 'all';

  const modalContent = (
    <div
      id="gg-oesd-b1-prep-print-root"
      data-testid="oesd-b1-prep-print-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Schwarz-Weiß Druck- und Lösungsblatt B1 ÖSD-Vorbereitung"
      className="fixed inset-0 z-[125] bg-slate-900/75 overflow-y-auto print:static print:inset-auto print:bg-white print:overflow-visible"
    >
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 13mm 14mm; }
          body.gg-printing-oesd-b1-prep > *:not(#gg-oesd-b1-prep-print-root) { display: none !important; }
          body.gg-printing-oesd-b1-prep #gg-oesd-b1-prep-print-root {
            position: static !important;
            background: #fff !important;
            color: #000 !important;
          }
          body.gg-printing-oesd-b1-prep .gg-prep-print-page {
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          body.gg-printing-oesd-b1-prep .gg-prep-page-break {
            page-break-before: always;
            break-before: page;
          }
        }
      `}</style>

      {/* Top Toolbar (Screen only) */}
      <div className="sticky top-0 z-20 bg-[#0F2B5B] text-white border-b border-white/10 px-4 sm:px-6 py-3 print:hidden">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
              Druck- &amp; Lösungsblatt (Schwarz-Weiß · GoGermany.club)
            </p>
            <p className="text-sm font-extrabold">
              {mode === 'modelltest' && test
                ? `B1 ÖSD-Vorbereitung · ${test.title}`
                : 'B1 ÖSD-Vorbereitung · Training & Grammatik (Auszug / Teilbestand)'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'modelltest' && (
              <select
                aria-label="Druckbereich auswählen"
                value={skillScope}
                onChange={(e) => setSkillScope(e.target.value as OesdB1PrepSkillId | 'all')}
                className="rounded-lg bg-white/10 border border-white/20 px-2.5 py-1.5 text-xs font-bold text-white"
              >
                <option value="lesen" className="text-slate-900">
                  Nur Lesen
                </option>
                <option value="hoeren" className="text-slate-900">
                  Nur Hören + Transkript
                </option>
                <option value="schreiben" className="text-slate-900">
                  Nur Schreiben
                </option>
                <option value="sprechen" className="text-slate-900">
                  Nur Sprechen
                </option>
                <option value="all" className="text-slate-900">
                  Gesamter Modelltest
                </option>
              </select>
            )}

            <label className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/20 px-2.5 py-1.5 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={includeSolutions}
                onChange={(e) => setIncludeSolutions(e.target.checked)}
                className="accent-[#D4AF37]"
              />
              <span>Lösungsblatt</span>
            </label>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-1.5 text-xs font-extrabold cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Jetzt drucken (SW)</span>
            </button>

            <button
              type="button"
              data-testid="oesd-b1-prep-print-close-btn"
              aria-label="Druckansicht schließen"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Black & White Sheet */}
      <div className="max-w-4xl mx-auto my-6 px-4 print:my-0 print:px-0">
        <div className="gg-prep-print-page bg-white text-black border border-black/20 rounded-xl p-6 sm:p-10 shadow-xl space-y-6">
          {/* Header */}
          <header className="border-b-2 border-black pb-4 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-widest">
                GoGermany.club · B1 ÖSD-Vorbereitung (Goethe-/ÖSD-Zertifikat B1)
              </p>
              <h1 className="text-xl sm:text-2xl font-black">
                {mode === 'modelltest' && test
                  ? `${test.title} — ${test.subtitle}`
                  : 'Training & Grammatik (Auszug / Teilbestand)'}
              </h1>
            </div>
            <div className="text-right text-xs space-y-1">
              <p>
                <strong>Datum:</strong> {formattedDate}
              </p>
              <p>Name: ______________________________</p>
              <p className="font-bold">www.gogermany.club</p>
            </div>
          </header>

          {/* MODELLTEST BODY */}
          {mode === 'modelltest' && test && (
            <div className="space-y-6 text-sm leading-relaxed">
              {showLesen && (
                <section className="space-y-4">
                  <h2 className="text-base font-black uppercase border-b border-black pb-1">
                    Lesen (65 Minuten · 5 Teile)
                  </h2>
                  {test.readingParts.map((part) => (
                    <div key={part.partNumber} className="space-y-2 border border-black/30 p-3.5">
                      <p className="font-bold">{part.title}</p>
                      <p className="text-xs italic">{part.instruction}</p>
                      <p className="font-bold pt-1">{part.textHeading}</p>
                      {part.paragraphs.map((p, i) => (
                        <p key={i} className="text-xs leading-relaxed">
                          {p}
                        </p>
                      ))}
                      <div className="pt-2 space-y-1.5 border-t border-black/20">
                        {part.questions.map((q) => (
                          <div key={q.id} className="text-xs">
                            <strong>{q.number}.</strong> {q.prompt} —{' '}
                            {q.options.map((o) => `[ ] ${o.label}`).join('   ')}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </section>
              )}

              {showHoeren && (
                <section className="space-y-4">
                  <h2 className="text-base font-black uppercase border-b border-black pb-1">
                    Hören (40 Minuten · inkl. Transkriptionen)
                  </h2>
                  {test.listeningParts.map((part) => (
                    <div key={part.partNumber} className="space-y-2 border border-black/30 p-3.5">
                      <p className="font-bold">{part.title}</p>
                      <p className="text-xs italic">Situation: {part.situation}</p>
                      <div className="space-y-1 pt-1">
                        {part.questions.map((q) => (
                          <div key={q.id} className="text-xs">
                            <strong>{q.number}.</strong> {q.prompt} —{' '}
                            {q.options.map((o) => `[ ] ${o.label}`).join('   ')}
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-dashed border-black/40 space-y-1">
                        <p className="text-[11px] font-bold uppercase">{part.transcriptTitle}</p>
                        {part.transcriptLines.map((line, i) => (
                          <p key={i} className="text-xs">
                            <strong>{line.speaker}:</strong> {line.text}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </section>
              )}

              {showSchreiben && (
                <section className="space-y-4">
                  <h2 className="text-base font-black uppercase border-b border-black pb-1">
                    Schreiben (60 Minuten · 3 Aufgaben)
                  </h2>
                  {test.writingTasks.map((task) => (
                    <div key={task.taskNumber} className="space-y-2 border border-black/30 p-3.5">
                      <p className="font-bold">{task.title}</p>
                      <p className="text-xs">{task.situation}</p>
                      <ul className="list-disc pl-5 text-xs space-y-0.5">
                        {task.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              )}

              {showSprechen && (
                <section className="space-y-4">
                  <h2 className="text-base font-black uppercase border-b border-black pb-1">
                    Sprechen (ca. 15 Minuten · 3 Teile)
                  </h2>
                  {test.speakingParts.map((part) => (
                    <div key={part.partNumber} className="space-y-2 border border-black/30 p-3.5">
                      <p className="font-bold">
                        {part.title} ({part.durationHint})
                      </p>
                      <p className="text-xs">{part.situation}</p>
                      <ul className="list-disc pl-5 text-xs space-y-0.5">
                        {part.bulletPoints.map((bp, i) => (
                          <li key={i}>{bp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              )}

              {includeSolutions && (
                <section className="gg-prep-page-break space-y-4 pt-4 border-t-2 border-black">
                  <h2 className="text-base font-black uppercase">
                    Lösungsblatt — {test.title} (GoGermany.club)
                  </h2>
                  {showLesen && (
                    <div className="space-y-1 text-xs">
                      <p className="font-bold uppercase">Lesen – Lösungen:</p>
                      {test.readingParts.flatMap((p) => p.questions).map((q) => (
                        <p key={q.id}>
                          <strong>Nr. {q.number}: {q.correctKey}</strong> — {q.explanationDe}
                        </p>
                      ))}
                    </div>
                  )}
                  {showHoeren && (
                    <div className="space-y-1 text-xs pt-2">
                      <p className="font-bold uppercase">Hören – Lösungen:</p>
                      {test.listeningParts.flatMap((p) => p.questions).map((q) => (
                        <p key={q.id}>
                          <strong>Nr. {q.number}: {q.correctKey}</strong> — {q.explanationDe}
                        </p>
                      ))}
                    </div>
                  )}
                  {showSchreiben && (
                    <div className="space-y-2 text-xs pt-2">
                      <p className="font-bold uppercase">Schreiben – Musterlösungen:</p>
                      {test.writingTasks.map((t) => (
                        <div key={t.taskNumber} className="border border-black/25 p-2.5">
                          <p className="font-bold">{t.title}</p>
                          <pre className="whitespace-pre-wrap font-sans mt-1">{t.modelAnswer}</pre>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* TRAINING & GRAMMATIK BODY */}
          {mode === 'training' && (
            <div className="space-y-5 text-xs leading-relaxed">
              <p className="border border-black/40 p-2.5 font-semibold">
                Hinweis (Auszug / Teilbestand): Kompakte Übungs- und Übersichtsblätter für
                Wortschatz, Strukturen/Grammatik, D/A/CH-Varianten &amp; Hör-Transkriptionen.
              </p>

              <section className="space-y-2">
                <h2 className="text-sm font-black uppercase border-b border-black pb-1">
                  1. Wortschatz &amp; Grammatik – Selbstkontrolle
                </h2>
                {[
                  ...OESD_B1_PREP_VOCAB_TOPICS.flatMap((t) => t.exercises),
                  ...OESD_B1_PREP_GRAMMAR_UNITS.flatMap((u) => u.exercises),
                ].map((q) => (
                  <p key={q.id}>
                    <strong>
                      [{q.topicTag} #{q.number}]
                    </strong>{' '}
                    {q.prompt} — {q.options.map((o) => `[ ] ${o.label}`).join('  ')}
                  </p>
                ))}
              </section>

              <section className="space-y-2">
                <h2 className="text-sm font-black uppercase border-b border-black pb-1">
                  2. D/A/CH-Vergleich (Deutschland · Österreich · Schweiz)
                </h2>
                <table className="w-full border-collapse border border-black text-xs">
                  <thead>
                    <tr className="border-b border-black">
                      <th className="border border-black px-2 py-1 text-left">Bereich</th>
                      <th className="border border-black px-2 py-1 text-left">D</th>
                      <th className="border border-black px-2 py-1 text-left">A</th>
                      <th className="border border-black px-2 py-1 text-left">CH</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OESD_B1_PREP_DACH_ENTRIES.map((row) => (
                      <tr key={row.id}>
                        <td className="border border-black px-2 py-1 font-bold">{row.topic}</td>
                        <td className="border border-black px-2 py-1">{row.de}</td>
                        <td className="border border-black px-2 py-1">{row.at}</td>
                        <td className="border border-black px-2 py-1">{row.ch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              {includeSolutions && (
                <section className="gg-prep-page-break space-y-3 pt-4 border-t-2 border-black">
                  <h2 className="text-sm font-black uppercase">
                    Lösungen &amp; Transkriptionen (GoGermany.club)
                  </h2>
                  {getAllTrainingQuizItems().map((q) => (
                    <p key={q.id}>
                      <strong>
                        {q.topicTag} Nr. {q.number}: {q.correctKey}
                      </strong>{' '}
                      — {q.explanationDe}
                    </p>
                  ))}

                  <div className="pt-2 space-y-2">
                    <p className="font-bold uppercase">Transkriptionen (Auszug / Teilbestand):</p>
                    {OESD_B1_PREP_TRAINING_TRANSCRIPTS.map((tr) => (
                      <div key={tr.id} className="border border-black/30 p-2.5 space-y-1">
                        <p className="font-bold">{tr.title}</p>
                        {tr.lines.map((l, idx) => (
                          <p key={idx}>
                            <strong>{l.speaker}:</strong> {l.text}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          <footer className="pt-4 border-t border-black/30 flex items-center justify-between text-[11px]">
            <span>GoGermany.club · Deutsch lernen mit Prof. Khalid</span>
            <span>B1 ÖSD-Vorbereitung · Schwarz-Weiß-Druckansicht</span>
          </footer>
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
