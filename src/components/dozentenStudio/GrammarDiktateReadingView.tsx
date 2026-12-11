import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import {
  DOZENTEN_C_TESTS,
  DOZENTEN_READING_TEXTS,
} from '../../data/dozentenGrammarData';
import type { CTestExercise } from '../../types/dozentenGrammarStudio';
import {
  evaluateCTestAnswers,
  evaluateDiktatAnswers,
  speakGermanGrammarText,
  stopGermanGrammarSpeech,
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

function buildInitialCTestValues(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const ex of DOZENTEN_C_TESTS) {
    if (ex.segments) {
      const count = ex.segments.filter((s) => typeof s.answer === 'string').length;
      map[ex.id] = Array.from({ length: count }, () => '');
    } else if (ex.clozeItems) {
      map[ex.id] = Array.from({ length: ex.clozeItems.length }, () => '');
    }
  }
  return map;
}

export function GrammarDiktateReadingView({
  showArabic,
  onFocusUmlautTarget,
}: GrammarDiktateReadingViewProps) {
  const [valuesById, setValuesById] = useState<Record<string, string[]>>(() =>
    buildInitialCTestValues()
  );
  const [resultsById, setResultsById] = useState<Record<string, ClozeEvaluationResult | null>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, boolean>>({});
  const [speakingReadingId, setSpeakingReadingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopGermanGrammarSpeech();
    };
  }, []);

  const cTestItems = DOZENTEN_C_TESTS.filter((ex) => Array.isArray(ex.segments));
  const diktatItems = DOZENTEN_C_TESTS.filter((ex) => Array.isArray(ex.clozeItems));

  const updateValueAt = (exerciseId: string, idx: number, val: string) => {
    setValuesById((prev) => {
      const current = [...(prev[exerciseId] ?? [])];
      current[idx] = val;
      return { ...prev, [exerciseId]: current };
    });
    if (resultsById[exerciseId]) {
      setResultsById((prev) => ({ ...prev, [exerciseId]: null }));
    }
  };

  const handleCheckCTest = (ex: CTestExercise) => {
    if (!ex.segments) return;
    const res = evaluateCTestAnswers(ex.segments, valuesById[ex.id] ?? []);
    setResultsById((prev) => ({ ...prev, [ex.id]: res }));
  };

  const handleShowCTestSolutions = (ex: CTestExercise) => {
    if (!ex.segments) return;
    const sols = ex.segments
      .filter((s) => typeof s.answer === 'string')
      .map((s) => s.answer!);
    setValuesById((prev) => ({ ...prev, [ex.id]: sols }));
    setResultsById((prev) => ({
      ...prev,
      [ex.id]: evaluateCTestAnswers(ex.segments!, sols),
    }));
  };

  const handleResetExercise = (ex: CTestExercise) => {
    const count = ex.segments
      ? ex.segments.filter((s) => typeof s.answer === 'string').length
      : ex.clozeItems?.length ?? 0;
    setValuesById((prev) => ({
      ...prev,
      [ex.id]: Array.from({ length: count }, () => ''),
    }));
    setResultsById((prev) => ({ ...prev, [ex.id]: null }));
  };

  const handleCheckDiktat = (ex: CTestExercise) => {
    if (!ex.clozeItems) return;
    const res = evaluateDiktatAnswers(ex.clozeItems, valuesById[ex.id] ?? []);
    setResultsById((prev) => ({ ...prev, [ex.id]: res }));
  };

  const handleShowDiktatSolutions = (ex: CTestExercise) => {
    if (!ex.clozeItems) return;
    const sols = ex.clozeItems.map((i) => i.answer);
    setValuesById((prev) => ({ ...prev, [ex.id]: sols }));
    setResultsById((prev) => ({
      ...prev,
      [ex.id]: evaluateDiktatAnswers(ex.clozeItems!, sols),
    }));
  };

  const handleSpeakReadingText = (id: string, textDe: string) => {
    if (speakingReadingId === id) {
      stopGermanGrammarSpeech();
      setSpeakingReadingId(null);
      return;
    }
    setSpeakingReadingId(id);
    const started = speakGermanGrammarText(textDe, () => {
      setSpeakingReadingId((prev) => (prev === id ? null : prev));
    });
    if (!started) {
      setSpeakingReadingId(null);
    }
  };

  return (
    <div className="space-y-6" data-testid="grammar-diktate-reading-view">
      {/* Section 1: C-Tests (B1 + 3× B2) & Rechtschreib-Diktat */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm">
        <div className="border-b-2 border-slate-100 pb-5 mb-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2 tabular-nums">
            Prüfungstraining A1–B2 · {cTestItems.length} C-Tests, {diktatItems.length} Diktat &amp; {DOZENTEN_READING_TEXTS.length} Lesetexte
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            Diktate, C-Test &amp; Leseverstehen
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Trainieren Sie Wortbildung in {cTestItems.length} C-Tests (inkl. 3 B2-Sachtexten), Groß- und Kleinschreibung im Rechtschreib-Diktat sowie Leseverstehen (A1–B2) mit Vorlesefunktion (de-DE) und Sofortkontrolle.
          </p>
        </div>

        {/* All C-Tests */}
        <div className="space-y-6 mb-6">
          {cTestItems.map((cTestItem) => {
            const values = valuesById[cTestItem.id] ?? [];
            const result = resultsById[cTestItem.id] ?? null;
            let runningIdx = -1;

            return (
              <div
                key={cTestItem.id}
                data-testid={`ctest-card-${cTestItem.id}`}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6"
              >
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
                  {cTestItem.segments?.map((seg, sIdx) => {
                    if (typeof seg.answer !== 'string') {
                      return <Fragment key={`${cTestItem.id}-txt-${sIdx}`}>{seg.text}</Fragment>;
                    }
                    runningIdx += 1;
                    const blankIdx = runningIdx;
                    const status = result?.statuses[blankIdx];
                    const inputBorder =
                      status === 'correct'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : status === 'incorrect'
                        ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                        : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

                    return (
                      <input
                        key={`${cTestItem.id}-inp-${blankIdx}`}
                        type="text"
                        aria-label={`${cTestItem.title} Lücke ${blankIdx + 1}`}
                        value={values[blankIdx] ?? ''}
                        placeholder={seg.hint || '...'}
                        onChange={(e) => updateValueAt(cTestItem.id, blankIdx, e.target.value)}
                        onFocus={(e) =>
                          onFocusUmlautTarget({
                            element: e.currentTarget,
                            applyValue: (nextVal) =>
                              updateValueAt(cTestItem.id, blankIdx, nextVal),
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
                    onClick={() => handleCheckCTest(cTestItem)}
                    className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    C-Test prüfen
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShowCTestSolutions(cTestItem)}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Lösung zeigen
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResetExercise(cTestItem)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Zurücksetzen
                  </button>
                </div>

                {result && (
                  <div
                    role="status"
                    className={`mt-3 rounded-lg px-4 py-2.5 text-sm font-bold border tabular-nums ${
                      result.isPerfect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-amber-50 border-amber-300 text-amber-900'
                    }`}
                  >
                    C-Test Ergebnis: {result.correctCount} von {result.total} Wortenden richtig.
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rechtschreib-Diktat (Groß-/Kleinschreibung!) */}
        <div className="space-y-6">
          {diktatItems.map((diktatItem) => {
            const values = valuesById[diktatItem.id] ?? [];
            const result = resultsById[diktatItem.id] ?? null;

            return (
              <div
                key={diktatItem.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6"
              >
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
                  {diktatItem.clozeItems?.map((item, idx) => {
                    const status = result?.statuses[idx];
                    const inputBorder =
                      status === 'correct'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : status === 'incorrect'
                        ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                        : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

                    return (
                      <div
                        key={`${diktatItem.id}-${idx}`}
                        className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 leading-8 flex flex-wrap items-center gap-x-1.5 gap-y-1"
                      >
                        <span>{item.before}</span>
                        <input
                          type="text"
                          aria-label={`Diktat Lücke ${idx + 1}`}
                          value={values[idx] ?? ''}
                          placeholder={item.hint || '...'}
                          onChange={(e) => updateValueAt(diktatItem.id, idx, e.target.value)}
                          onFocus={(e) =>
                            onFocusUmlautTarget({
                              element: e.currentTarget,
                              applyValue: (nextVal) =>
                                updateValueAt(diktatItem.id, idx, nextVal),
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
                    onClick={() => handleCheckDiktat(diktatItem)}
                    className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Rechtschreibung prüfen
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShowDiktatSolutions(diktatItem)}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Lösung zeigen
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResetExercise(diktatItem)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Zurücksetzen
                  </button>
                </div>

                {result && (
                  <div
                    role="status"
                    className={`mt-3 rounded-lg px-4 py-2.5 text-sm font-bold border tabular-nums ${
                      result.isPerfect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-amber-50 border-amber-300 text-amber-900'
                    }`}
                  >
                    Rechtschreibung: {result.correctCount} von {result.total} exakt richtig (Groß-/Kleinschreibung geprüft).
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Leseverstehen A1–B2 (5 Texts with de-DE Audio Read-Aloud) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
          Leseverstehen mit Richtig/Falsch-Training (A1–B2 · {DOZENTEN_READING_TEXTS.length} Texte)
        </h2>

        <div className="space-y-6">
          {DOZENTEN_READING_TEXTS.map((rt) => {
            const isSpeaking = speakingReadingId === rt.id;

            return (
              <article
                key={rt.id}
                data-testid={`reading-card-${rt.id}`}
                className="border border-slate-200 rounded-xl p-4 sm:p-6 bg-slate-50/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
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

                  <button
                    type="button"
                    onClick={() => handleSpeakReadingText(rt.id, rt.textDe)}
                    aria-pressed={isSpeaking}
                    aria-label={
                      isSpeaking
                        ? `Vorlesen für „${rt.title}“ stoppen`
                        : `Lesetext „${rt.title}“ auf Deutsch vorlesen`
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSpeaking
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-red-50 hover:border-red-300 hover:text-red-700'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                        Stoppen
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        🔊 Vorlesen (de-DE)
                      </>
                    )}
                  </button>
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
            );
          })}
        </div>
      </section>
    </div>
  );
}
