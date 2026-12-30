import { Printer, X } from 'lucide-react';
import {
  OESD_B2_DACH_ENTRIES,
  OESD_B2_GRAMMAR_UNITS,
  OESD_B2_REDEMITTEL,
  OESD_B2_VOCAB_TOPICS,
} from '../../data/oesdB2LernstoffData';

interface OesdB2LernstoffPrintModalProps {
  onClose: () => void;
}

export function OesdB2LernstoffPrintModal({ onClose }: OesdB2LernstoffPrintModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ÖSD B2 Lernstoff – Schwarz-Weiß-Druckblatt"
      data-testid="oesd-b2-lernstoff-print-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-5 print:static print:bg-white print:p-0"
    >
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #gg-oesd-b2-lernstoff-print-sheet,
          #gg-oesd-b2-lernstoff-print-sheet * { visibility: visible; }
          #gg-oesd-b2-lernstoff-print-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .gg-b2-lernstoff-no-print { display: none !important; }
        }
      `}</style>

      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none">
        {/* Top Action Bar */}
        <div className="gg-b2-lernstoff-no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0F2B5B] px-5 py-3.5 text-white">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#FDE68A]">
              GoGermany.club · Schwarz-Weiß-Druckblatt (SW)
            </p>
            <h3 className="text-sm sm:text-base font-extrabold">
              ÖSD B2 Lernstoff · Regeln, Wortschatz, Redemittel &amp; D/A/CH
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="oesd-b2-lernstoff-print-trigger"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] px-4 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Drucken / PDF (SW)</span>
            </button>
            <button
              type="button"
              aria-label="Druckansicht schließen"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Black-and-White Sheet */}
        <div
          id="gg-oesd-b2-lernstoff-print-sheet"
          className="overflow-y-auto bg-white p-6 sm:p-8 text-black space-y-6"
        >
          {/* Monochrome GoGermany.club Header */}
          <div className="border-b-2 border-black pb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest">
                GoGermany.club · Deutsch lernen mit Prof. Khalid
              </p>
              <h1 className="text-xl font-black mt-0.5">
                ÖSD Zertifikat B2 · Lernstoff-Kompaktblatt (SW)
              </h1>
            </div>
            <p className="text-xs font-semibold">
              Regeln · Wortschatz · Redemittel · D/A/CH
            </p>
          </div>

          {/* 1. Grammatik & Regeln */}
          <section className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider border-b border-black pb-1">
              1. Grammatik &amp; Kernregeln (B2)
            </h2>
            {OESD_B2_GRAMMAR_UNITS.map((unit) => (
              <div key={unit.id} className="border border-black/30 p-3 space-y-1.5">
                <h3 className="text-xs font-extrabold">{unit.title}</h3>
                <ul className="list-disc pl-4 text-xs space-y-0.5">
                  {unit.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* 2. Wortschatz */}
          <section className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider border-b border-black pb-1">
              2. Wortschatz-Themen (B2)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {OESD_B2_VOCAB_TOPICS.map((topic) => (
                <div key={topic.id} className="border border-black/30 p-3 space-y-1.5">
                  <h3 className="text-xs font-extrabold">{topic.titleDe}</h3>
                  <ul className="space-y-1 text-xs">
                    {topic.words.map((w) => (
                      <li key={w.de}>
                        <strong>{w.de}</strong> — <span dir="rtl">{w.ar}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Redemittel */}
          <section className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider border-b border-black pb-1">
              3. Prüfungs-Redemittel (Schreiben &amp; Sprechen B2)
            </h2>
            {OESD_B2_REDEMITTEL.map((grp) => (
              <div key={grp.id} className="border border-black/30 p-3 space-y-1">
                <h3 className="text-xs font-extrabold">{grp.titleDe}</h3>
                <ul className="list-disc pl-4 text-xs space-y-0.5">
                  {grp.phrases.map((p) => (
                    <li key={p.de}>{p.de}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* 4. D/A/CH */}
          <section className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-wider border-b border-black pb-1">
              4. D / A / CH – Wichtige Varianten für ÖSD B2
            </h2>
            <table className="w-full border-collapse border border-black/40 text-xs">
              <thead>
                <tr className="border-b border-black/50 bg-neutral-100">
                  <th className="border-r border-black/30 p-1.5 text-left">Deutschland (D)</th>
                  <th className="border-r border-black/30 p-1.5 text-left">Österreich (A)</th>
                  <th className="border-r border-black/30 p-1.5 text-left">Schweiz (CH)</th>
                  <th className="p-1.5 text-right">Arabisch</th>
                </tr>
              </thead>
              <tbody>
                {OESD_B2_DACH_ENTRIES.map((row) => (
                  <tr key={row.de} className="border-b border-black/20">
                    <td className="border-r border-black/20 p-1.5 font-semibold">{row.de}</td>
                    <td className="border-r border-black/20 p-1.5">{row.at}</td>
                    <td className="border-r border-black/20 p-1.5">{row.ch}</td>
                    <td dir="rtl" className="p-1.5 text-right">{row.ar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <footer className="border-t border-black/40 pt-2 text-[11px] flex items-center justify-between">
            <span>© GoGermany.club · Prof. Khalid</span>
            <span>ÖSD B2 Lernstoff (Schwarz-Weiß-Ausdruck)</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
