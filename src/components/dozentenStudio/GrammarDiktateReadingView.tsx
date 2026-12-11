import { Fragment, useState } from 'react';
import {
  DOZENTEN_C_TESTS,
  DOZENTEN_READING_TEXTS,
} from '../../data/dozentenGrammarData';
import {
  evaluateCTestAnswers,
  evaluateDiktatAnswers,
  type ClozeEvaluationResult,
} from '../../utils/dozentenGrammarLogic';
import {
  getLevelBadgeClasses,
  type ActiveUmlautTarget,
} from './GrammarTopicArticleView';

interface GrammarDiktateReadingViewProps {
  showArabic: boolean;
  onFocusUmlautTarget: (target: ActiveUmlautTarget) => void;
}

export function GrammarDiktateReadingView({
  showArabic,
  onFocusUmlautTarget,
}: GrammarDiktateReadingViewProps) {
  const cTestItem = DOZENTEN_C_TESTS[0];
  const diktatItem = DOZENTEN_C_TESTS[1];

  const cTestBlankCount = (cTestItem?.segments ?? []).filter(
    (s) => typeof s.answer === 'string'
  ).length;
  const diktatBlankCount = diktatItem?.clozeItems?.length ?? 0;

  const [cTestValues, setCTestValues] = useState<string[]>(() =>
    Array.from({ length: cTestBlankCount }, () => '')
  );
  const [cTestResult, setCTestResult] = useState<ClozeEvaluationResult | null>(null);

  const [diktatValues, setDiktatValues] = useState<string[]>(() =>
    Array.from({ length: diktatBlankCount }, () => '')
  );
  const [diktatResult, setDiktatResult] = useState<ClozeEvaluationResult | null>(null);

  const [readingAnswers, setReadingAnswers] = useState<Record<string, boolean>>({});

  const updateCTestAt = (idx: number, val: string) => {
    setCTestValues((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
    if (cTestResult) setCTestResult(null);
  };

  const updateDiktatAt = (idx: number, val: string) => {
    setDiktatValues((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
    if (diktatResult) setDiktatResult(null);
  };

  let runningCTestIdx = -1;

  return (
    <div className="space-y-6" data-testid="grammar-diktate-reading-view">
      {/* Intro Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm">
        <div className="border-b-2 border-slate-100 pb-5 mb-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2">
            Prüfungstraining A1–B2
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            Diktate, C-Test &amp; Leseverstehen
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Trainieren Sie Wortbildung im C-Test, Groß- und Kleinschreibung im Rechtschreib-Diktat sowie Leseverstehen mit Richtig/Falsch-Sofortkontrolle.
          </p>
        </div>

        {/* 1. C-Test */}
        {cTestItem && cTestItem.segments && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-extrabold ${getLevelBadgeClasses(
                  cTestItem.level
                )}`}
              >
                {cTestItem.level}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {cTestItem.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mb-4">
              {cTestItem.instructionDe}
            </p>

            <div className="bg-white border border-slate-200 rounded-lg p-4 text-sm sm:text-[15px] text-slate-800 leading-9">
              {cTestItem.segments.map((seg, sIdx) => {
                if (typeof seg.answer !== 'string') {
                  return <Fragment key={`ct-txt-${sIdx}`}>{seg.text}</Fragment>;
                }
                runningCTestIdx += 1;
                const blankIdx = runningCTestIdx;
                const status = cTestResult?.statuses[blankIdx];
                const inputBorder =
                  status === 'correct'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                    : status === 'incorrect'
                    ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                    : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

                return (
                  <input
                    key={`ct-inp-${blankIdx}`}
                    type="text"
                    aria-label={`C-Test Lücke ${blankIdx + 1}`}
                    value={cTestValues[blankIdx] ?? ''}
                    placeholder={seg.hint || '...'}
                    onChange={(e) => updateCTestAt(blankIdx, e.target.value)}
                    onFocus={(e) =>
                      onFocusUmlautTarget({
                        element: e.currentTarget,
                        applyValue: (nextVal) => updateCTestAt(blankIdx, nextVal),
                      })
                    }
                    className={`inline-block w-24 sm:w-28 mx-0.5 px-2 py-0.5 rounded border-2 text-sm align-baseline focus:outline-none ${inputBorder}`}
                  />
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setCTestResult(evaluateCTestAnswers(cTestItem.segments!, cTestValues))
                }
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                C-Test prüfen
              </button>
              <button
                type="button"
                onClick={() => {
                  const sols = cTestItem
                    .segments!.filter((s) => typeof s.answer === 'string')
                    .map((s) => s.answer!);
                  setCTestValues(sols);
                  setCTestResult(evaluateCTestAnswers(cTestItem.segments!, sols));
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                Lösung zeigen
              </button>
            </div>

            {cTestResult && (
              <div
                role="status"
                className={`mt-3 rounded-lg px-4 py-2.5 text-sm font-bold border tabular-nums ${
                  cTestResult.isPerfect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                C-Test Ergebnis: {cTestResult.correctCount} von {cTestResult.total} Wortenden richtig.
              </div>
            )}
          </div>
        )}

        {/* 2. Rechtschreib-Diktat (Groß-/Kleinschreibung!) */}
        {diktatItem && diktatItem.clozeItems && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-extrabold ${getLevelBadgeClasses(
                  diktatItem.level
                )}`}
              >
                {diktatItem.level}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {diktatItem.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mb-4">
              {diktatItem.instructionDe}
            </p>

            <div className="space-y-2.5">
              {diktatItem.clozeItems.map((item, idx) => {
                const status = diktatResult?.statuses[idx];
                const inputBorder =
                  status === 'correct'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                    : status === 'incorrect'
                    ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                    : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

                return (
                  <div
                    key={`diktat-${idx}`}
                    className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 leading-8 flex flex-wrap items-center gap-x-1.5 gap-y-1"
                  >
                    <span>{item.before}</span>
                    <input
                      type="text"
                      aria-label={`Diktat Lücke ${idx + 1}`}
                      value={diktatValues[idx] ?? ''}
                      placeholder={item.hint || '...'}
                      onChange={(e) => updateDiktatAt(idx, e.target.value)}
                      onFocus={(e) =>
                        onFocusUmlautTarget({
                          element: e.currentTarget,
                          applyValue: (nextVal) => updateDiktatAt(idx, nextVal),
                        })
                      }
                      className={`inline-block w-36 sm:w-44 px-2.5 py-0.5 rounded-md border-2 text-sm focus:outline-none ${inputBorder}`}
                    />
                    <span>{item.after}</span>
                    {status === 'incorrect' && (
                      <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        Exakt: {item.answer}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setDiktatResult(
                    evaluateDiktatAnswers(diktatItem.clozeItems!, diktatValues)
                  )
                }
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                Rechtschreibung prüfen
              </button>
              <button
                type="button"
                onClick={() => {
                  const sols = diktatItem.clozeItems!.map((i) => i.answer);
                  setDiktatValues(sols);
                  setDiktatResult(evaluateDiktatAnswers(diktatItem.clozeItems!, sols));
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                Lösung zeigen
              </button>
            </div>

            {diktatResult && (
              <div
                role="status"
                className={`mt-3 rounded-lg px-4 py-2.5 text-sm font-bold border tabular-nums ${
                  diktatResult.isPerfect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                Rechtschreibung: {diktatResult.correctCount} von {diktatResult.total} exakt richtig (Groß-/Kleinschreibung geprüft).
              </div>
            )}
          </div>
        )}
      </section>

      {/* 3. Leseverstehen A1-B1 */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
          Leseverstehen mit Richtig/Falsch-Training (A1–B1)
        </h2>

        <div className="space-y-6">
          {DOZENTEN_READING_TEXTS.map((rt) => (
            <article
              key={rt.id}
              className="border border-slate-200 rounded-xl p-4 sm:p-6 bg-slate-50/50"
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-extrabold ${getLevelBadgeClasses(
                    rt.level
                  )}`}
                >
                  {rt.level}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {rt.title}
                </h3>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4 mb-4">
                <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {rt.textDe}
                </p>
                {showArabic && rt.textAr && (
                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-3 pt-2.5 border-t border-slate-200 text-sm text-slate-700 leading-relaxed"
                  >
                    {rt.textAr}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {rt.questions.map((q, qIdx) => {
                  const key = `${rt.id}-${qIdx}`;
                  const chosen = readingAnswers[key];
                  const answered = typeof chosen === 'boolean';
                  const isCorrect = answered && chosen === q.correct;

                  return (
                    <div
                      key={key}
                      className="bg-white border border-slate-200 rounded-lg p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-900">
                          <span className="text-red-600 font-bold mr-1.5 tabular-nums">
                            {qIdx + 1}.
                          </span>
                          {q.stmt}
                        </p>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setReadingAnswers((prev) => ({ ...prev, [key]: true }))
                            }
                            aria-pressed={chosen === true}
                            className={`px-3 py-1.5 rounded-md border text-xs font-bold transition-colors cursor-pointer ${
                              chosen === true
                                ? q.correct
                                  ? 'bg-emerald-700 text-white border-emerald-700'
                                  : 'bg-red-600 text-white border-red-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            Richtig
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setReadingAnswers((prev) => ({ ...prev, [key]: false }))
                            }
                            aria-pressed={chosen === false}
                            className={`px-3 py-1.5 rounded-md border text-xs font-bold transition-colors cursor-pointer ${
                              chosen === false
                                ? !q.correct
                                  ? 'bg-emerald-700 text-white border-emerald-700'
                                  : 'bg-red-600 text-white border-red-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            Falsch
                          </button>
                        </div>
                      </div>

                      {answered && (
                        <p
                          className={`mt-2 text-xs sm:text-sm font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {isCorrect ? '✓ Richtig! ' : '✗ Falsch. '}
                          <span className="font-normal text-slate-700">
                            {q.explanation}
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
