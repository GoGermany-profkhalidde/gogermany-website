import {
  CheckCircle2,
  Eye,
  EyeOff,
  PenLine,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import type { TelcA2OfficialSchreiben } from '../../types/telcA2Official';
import {
  evaluateTelcA2WritingPart2,
  isAcceptedA2GapAnswer,
} from '../../utils/telcA2OfficialLogic';

interface TelcA2SchreibenSectionProps {
  schreiben: TelcA2OfficialSchreiben;
  answersT1: Record<number, string>;
  draftT2: string;
  checklistT2: [boolean, boolean, boolean];
  checkedT1: boolean;
  onChangeT1: (num: number, val: string) => void;
  onChangeDraftT2: (val: string) => void;
  onToggleChecklistT2: (idx: 0 | 1 | 2) => void;
  onCheckT1: () => void;
  onReset: () => void;
}

export function TelcA2SchreibenSection({
  schreiben,
  answersT1,
  draftT2,
  checklistT2,
  checkedT1,
  onChangeT1,
  onChangeDraftT2,
  onToggleChecklistT2,
  onCheckT1,
  onReset,
}: TelcA2SchreibenSectionProps) {
  const [showRedemittel, setShowRedemittel] = useState(false);
  const [showModelSolution, setShowModelSolution] = useState(false);

  const formScore = schreiben.teil1.gaps.filter((g) =>
    isAcceptedA2GapAnswer(g.acceptedAnswers, answersT1[g.number])
  ).length;

  const evalT2 = evaluateTelcA2WritingPart2(
    draftT2,
    checklistT2,
    schreiben.teil2.targetWordRange
  );

  return (
    <div className="space-y-8" data-testid="telc-a2-schreiben-section">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#162647] text-white shrink-0">
          <PenLine className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#162647]">
            3. Schreiben (Teil der 50 Min. Lesen &amp; Schreiben · {schreiben.maxPoints} Punkte)
          </h2>
          <p className="text-xs text-slate-600">
            Teil 1: Formular mit 5 Lücken (Aufgaben 16–20 · 5 Pkt.) · Teil 2: Kurze Nachricht/E-Mail (30–40 Wörter · 10 Pkt.) inkl. Musterlösung auf Deutsch &amp; Arabisch
          </p>
        </div>
      </div>

      {/* TEIL 1: Formular (Aufgaben 16–20) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <h3 className="text-base font-extrabold text-[#162647]">
            {schreiben.teil1.titleDe}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">{schreiben.teil1.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {schreiben.teil1.instructionAr}
          </p>
        </div>

        {/* Context Information */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-sm text-slate-800 leading-relaxed">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-900 mb-1">
            Informationen für das Formular
          </div>
          <p>{schreiben.teil1.situationText}</p>
        </div>

        {/* Authentic Registration / Booking Form */}
        <div className="rounded-xl border-2 border-[#162647] overflow-hidden">
          <div className="bg-[#162647] px-4 py-2.5 text-white text-xs sm:text-sm font-black uppercase tracking-wide">
            {schreiben.teil1.formTitle}
          </div>
          <div className="p-4 sm:p-5 bg-white space-y-4">
            {/* Static Prefilled Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200">
              {schreiben.teil1.staticFields.map((sf) => (
                <div
                  key={sf.label}
                  className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5"
                >
                  <div className="text-[11px] font-bold text-slate-500">{sf.label}</div>
                  <div className="text-sm font-extrabold text-[#162647] mt-0.5">{sf.value}</div>
                </div>
              ))}
            </div>

            {/* 5 Interactive Gaps (16–20) */}
            <div className="space-y-3">
              {schreiben.teil1.gaps.map((gap) => {
                const val = answersT1[gap.number] ?? '';
                const isCorrect =
                  checkedT1 && isAcceptedA2GapAnswer(gap.acceptedAnswers, val);

                return (
                  <div
                    key={gap.number}
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      checkedT1
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label
                        htmlFor={`a2-form-gap-${gap.number}`}
                        className="text-xs sm:text-sm font-extrabold text-[#162647]"
                      >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#C81E1E] text-white font-mono text-xs mr-2">
                          {gap.number}
                        </span>
                        {gap.fieldLabel}
                      </label>
                      <input
                        id={`a2-form-gap-${gap.number}`}
                        type="text"
                        value={val}
                        onChange={(e) => onChangeT1(gap.number, e.target.value)}
                        placeholder={gap.placeholder}
                        className={`h-9 sm:w-72 rounded-lg border px-3 text-sm font-bold text-[#162647] bg-white focus:outline-none focus:ring-2 focus:ring-[#162647] ${
                          checkedT1
                            ? isCorrect
                              ? 'border-emerald-500'
                              : 'border-rose-500'
                            : 'border-slate-300'
                        }`}
                      />
                    </div>

                    {checkedT1 && (
                      <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                        <div className="font-extrabold">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Richtig! ({gap.displayAnswer})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700">
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Korrekte Eintragung: {gap.displayAnswer}
                            </span>
                          )}
                        </div>
                        <p className="text-slate-600">
                          <strong>Beleg:</strong> „{gap.evidenceQuote}“
                        </p>
                        <p className="text-slate-700">{gap.explanationDe}</p>
                        <p dir="rtl" className="text-slate-600 font-medium">
                          {gap.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              {checkedT1 ? (
                <p className="text-sm font-extrabold text-[#162647] tabular-nums">
                  Formular-Ergebnis: <span className="text-emerald-700">{formScore} / 5 Punkte</span>
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  Ergänzen Sie alle 5 Felder und prüfen Sie Ihre Eintragungen sofort.
                </p>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 text-xs font-extrabold text-slate-700 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Leeren</span>
                </button>
                <button
                  type="button"
                  data-testid="telc-a2-check-schreiben-t1-btn"
                  onClick={onCheckT1}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Formular prüfen</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEIL 2: Kurze Nachricht / E-Mail (30–40 Wörter) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-[#162647]">
              {schreiben.teil2.titleDe}
            </h3>
            <span className="rounded-md bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-extrabold text-[#162647]">
              {schreiben.teil2.recipientLabel} · 10 Punkte
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{schreiben.teil2.instructionDe}</p>
          <p dir="rtl" className="text-xs text-slate-500">
            {schreiben.teil2.instructionAr}
          </p>
        </div>

        {/* Situation & 3 Content Points Checklist */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <p className="text-sm font-bold text-[#162647]">{schreiben.teil2.situationDe}</p>
          <p dir="rtl" className="text-xs font-semibold text-slate-600">
            {schreiben.teil2.situationAr}
          </p>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              3 Inhaltspunkte (abhaken, sobald erledigt):
            </div>
            {schreiben.teil2.contentPoints.map((pt, idx) => {
              const i = idx as 0 | 1 | 2;
              return (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-2.5 cursor-pointer hover:border-[#162647]/40"
                >
                  <input
                    type="checkbox"
                    checked={checklistT2[i]}
                    onChange={() => onToggleChecklistT2(i)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer shrink-0"
                  />
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs sm:text-sm font-bold text-slate-900">
                      {idx + 1}. {pt.de}
                    </span>
                    <span dir="rtl" className="block text-xs text-slate-500 mt-0.5">
                      {pt.ar}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Writing Area + Live Word Counter */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="telc-a2-email-draft"
              className="text-xs font-extrabold uppercase tracking-wider text-[#162647]"
            >
              Ihre Nachricht / E-Mail
            </label>
            <span
              className={`rounded-md px-2.5 py-0.5 text-xs font-extrabold tabular-nums ${
                evalT2.inTargetRange
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {evalT2.wordCount} Wörter (Ziel: {schreiben.teil2.targetWordRange[0]}–
              {schreiben.teil2.targetWordRange[1]}) · ca. {evalT2.estimatedPoints}/10 Pkt.
            </span>
          </div>
          <textarea
            id="telc-a2-email-draft"
            rows={6}
            value={draftT2}
            onChange={(e) => onChangeDraftT2(e.target.value)}
            placeholder="Schreiben Sie hier Ihre Nachricht mit Anrede, allen 3 Punkten und Gruß..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 leading-relaxed focus:border-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647]/20"
          />
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs space-y-1">
            <p className="font-semibold text-slate-700">{evalT2.feedbackDe}</p>
            <p dir="rtl" className="text-slate-600">
              {evalT2.feedbackAr}
            </p>
          </div>
        </div>

        {/* Toggle Buttons for Redemittel & DE/AR Model Solution */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowRedemittel((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 text-xs font-extrabold text-[#162647] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
            <span>
              {showRedemittel ? 'Redemittel ausblenden' : 'Redemittel-Hilfe (DE & AR)'}
            </span>
          </button>

          <button
            type="button"
            data-testid="telc-a2-toggle-model-email-btn"
            onClick={() => setShowModelSolution((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            {showModelSolution ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Musterlösung ausblenden</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Musterlösung anzeigen (Deutsch &amp; Arabisch)</span>
              </>
            )}
          </button>
        </div>

        {showRedemittel && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#162647]">
              Nützliche Redemittel (Deutsch &amp; Arabisch)
            </div>
            <div className="space-y-1.5">
              {schreiben.teil2.redemittel.map((r, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs"
                >
                  <span className="font-bold text-[#162647]">{r.de}</span>
                  <span dir="rtl" className="text-slate-600">
                    {r.ar}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {showModelSolution && (
          <div
            data-testid="telc-a2-model-email-box"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-4 space-y-2">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-800">
                Musterlösung (Deutsch)
              </div>
              <p className="text-sm text-slate-900 whitespace-pre-line leading-relaxed font-medium">
                {schreiben.teil2.modelSolutionDe}
              </p>
            </div>
            <div
              dir="rtl"
              className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-4 space-y-2"
            >
              <div className="text-xs font-black text-emerald-800">
                الحل النموذجي (بالعربية)
              </div>
              <p className="text-sm text-slate-900 whitespace-pre-line leading-relaxed font-medium">
                {schreiben.teil2.modelSolutionAr}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
