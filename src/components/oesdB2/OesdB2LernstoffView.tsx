import {
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe2,
  Headphones,
  Layers,
  MessageSquareQuote,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { OESD_B2_MODEL_TESTS } from '../../data/oesdB2';
import {
  OESD_B2_DACH_ENTRIES,
  OESD_B2_DACH_QUIZ,
  OESD_B2_GRAMMAR_UNITS,
  OESD_B2_REDEMITTEL,
  OESD_B2_VOCAB_TOPICS,
  getAllOesdB2LernstoffQuizItems,
  type OesdB2QuizItem,
} from '../../data/oesdB2LernstoffData';
import type { OesdB1PrepGradeResult } from '../../types/oesdB1Prep';
import { gradePrepQuestionList } from '../../utils/oesdB1PrepLogic';

type B2LernstoffSubTab = 'grammatik' | 'wortschatz' | 'redemittel' | 'dach';
type B2UebungenSubTab = 'teil-training' | 'transkriptionen';

interface OesdB2LernstoffViewProps {
  mode: 'lernstoff' | 'uebungen';
  onOpenPrintModal: () => void;
}

export function OesdB2LernstoffView({ mode, onOpenPrintModal }: OesdB2LernstoffViewProps) {
  const [lernstoffTab, setLernstoffTab] = useState<B2LernstoffSubTab>('grammatik');
  const [uebungenTab, setUebungenTab] = useState<B2UebungenSubTab>('teil-training');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grade, setGrade] = useState<OesdB1PrepGradeResult | null>(null);
  const [openTranscriptKeys, setOpenTranscriptKeys] = useState<Record<string, boolean>>({
    'test-1-t1': true,
  });

  const allQuizItems = getAllOesdB2LernstoffQuizItems();

  const handleSelectOption = (questionId: string, optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
  };

  const handleEvaluate = () => {
    setGrade(gradePrepQuestionList(allQuizItems, answers));
  };

  const handleReset = () => {
    setAnswers({});
    setGrade(null);
  };

  const renderQuizCard = (q: OesdB2QuizItem, idx: number) => {
    const selected = answers[q.id];
    const isChecked = grade !== null;
    const isCorrect = isChecked && selected === q.correctKey;

    return (
      <div
        key={q.id}
        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
      >
        <p className="text-xs sm:text-sm font-bold text-[#0F2B5B]">
          {idx + 1}. {q.prompt}
        </p>
        <div className="flex flex-wrap gap-2">
          {q.options.map((opt) => {
            const active = selected === opt.key;
            let btnStyle =
              'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F2B5B]/50';
            if (isChecked) {
              if (opt.key === q.correctKey) {
                btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-extrabold';
              } else if (active && opt.key !== q.correctKey) {
                btnStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
              }
            } else if (active) {
              btnStyle = 'border-[#0F2B5B] bg-[#0F2B5B] text-white font-extrabold';
            }

            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleSelectOption(q.id, opt.key)}
                className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
              >
                <span className="uppercase font-extrabold mr-1.5">{opt.key})</span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {isChecked && (
          <p
            className={`text-xs font-semibold flex items-center gap-1.5 ${
              isCorrect ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{q.explanationDe}</span>
          </p>
        )}
      </div>
    );
  };

  if (mode === 'uebungen') {
    return (
      <div data-testid="oesd-b2-uebungen-view" className="space-y-5">
        {/* Subtabs: Teil-Training | Transkriptionen */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="ÖSD B2 Übungen" className="flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={uebungenTab === 'teil-training'}
              data-testid="oesd-b2-uebungen-subtab-training"
              onClick={() => setUebungenTab('teil-training')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                uebungenTab === 'teil-training'
                  ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Teil-Training (Grammatik, Wortschatz &amp; D/A/CH)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={uebungenTab === 'transkriptionen'}
              data-testid="oesd-b2-uebungen-subtab-transkripte"
              onClick={() => setUebungenTab('transkriptionen')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                uebungenTab === 'transkriptionen'
                  ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
              }`}
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Hören-Transkriptionen (Tests 1–3)</span>
            </button>
          </div>
        </div>

        {uebungenTab === 'teil-training' ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                  ÖSD B2 Teil-Training · {allQuizItems.length} interaktive Aufgaben
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Trainiere gezielt Passiv, Konnektoren, Konjunktiv II, B2-Wortschatz und D/A/CH-Varianten mit sofortiger Auswertung.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="oesd-b2-uebungen-evaluate-btn"
                  onClick={handleEvaluate}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163A75] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Auswerten</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurücksetzen</span>
                </button>
              </div>
            </div>

            {grade && (
              <div
                data-testid="oesd-b2-uebungen-grade-banner"
                className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold ${
                  grade.passed
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                <span>
                  Ergebnis: {grade.earned} / {grade.total} Punkte ({grade.percent} %)
                </span>
                <span>{grade.passed ? 'Starkes B2-Niveau!' : 'Weiter üben – Erklärungen stehen direkt unter jeder Aufgabe.'}</span>
              </div>
            )}

            <div className="space-y-3">
              {allQuizItems.map((q, idx) => renderQuizCard(q, idx))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                Alle Hörverstehen-Transkriptionen (ÖSD B2 · Test 1, Test 2 &amp; Test 3)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Lies die kompletten Hörtexte als gezieltes Lese- und Wortschatztraining oder zur Kontrolle nach dem Modelltest.
              </p>
            </div>

            {OESD_B2_MODEL_TESTS.map((modelTest) => {
              const t1Key = `${modelTest.id}-t1`;
              const t2Key = `${modelTest.id}-t2`;
              const open1 = Boolean(openTranscriptKeys[t1Key]);
              const open2 = Boolean(openTranscriptKeys[t2Key]);
              return (
                <div
                  key={modelTest.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
                >
                  <div className="bg-[#F8FAFC] px-4 sm:px-5 py-3 border-b border-slate-200">
                    <p className="text-xs sm:text-sm font-extrabold text-[#0F2B5B]">
                      ÖSD B2 – Test {modelTest.testNumber}: {modelTest.subtitle}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {/* Listening Task 1 Transcript */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTranscriptKeys((prev) => ({ ...prev, [t1Key]: !prev[t1Key] }))
                        }
                        className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-bold text-[#0F2B5B]">
                          Aufgabe 1 (Radiobeitrag): {modelTest.listening.task1.transcriptTitle}
                        </span>
                        {open1 ? (
                          <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {open1 && (
                        <div className="px-4 sm:px-5 pb-4 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#F8FAFC]/60">
                          {modelTest.listening.task1.transcriptIntro && (
                            <p className="text-xs font-semibold text-slate-500 italic">
                              {modelTest.listening.task1.transcriptIntro}
                            </p>
                          )}
                          {modelTest.listening.task1.transcriptTurns.map((turn, i) => (
                            <p key={i}>
                              {turn.speaker && (
                                <strong className="text-[#0F2B5B] mr-1">{turn.speaker}:</strong>
                              )}
                              <span>{turn.text}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Listening Task 2 Transcript */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenTranscriptKeys((prev) => ({ ...prev, [t2Key]: !prev[t2Key] }))
                        }
                        className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-bold text-[#0F2B5B]">
                          Aufgabe 2 (Gespräch/Interview): {modelTest.listening.task2.transcriptTitle}
                        </span>
                        {open2 ? (
                          <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {open2 && (
                        <div className="px-4 sm:px-5 pb-4 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#F8FAFC]/60">
                          {modelTest.listening.task2.transcriptTurns.map((turn, i) => (
                            <p key={i}>
                              {turn.speaker && (
                                <strong className="text-[#0F2B5B] mr-1">{turn.speaker}:</strong>
                              )}
                              <span>{turn.text}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div data-testid="oesd-b2-lernstoff-view" className="space-y-5">
      {/* Sub-navigation + SW Print Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="ÖSD B2 Lernstoff Bereiche" className="flex flex-wrap gap-2">
          {(
            [
              { id: 'grammatik', label: 'Regeln & Grammatik', Icon: Layers },
              { id: 'wortschatz', label: 'Wortschatz', Icon: BookMarked },
              { id: 'redemittel', label: 'Redemittel', Icon: MessageSquareQuote },
              { id: 'dach', label: 'D/A/CH-Vergleich', Icon: Globe2 },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = lernstoffTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`oesd-b2-lernstoff-subtab-${id}`}
                onClick={() => setLernstoffTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          data-testid="oesd-b2-lernstoff-print-btn"
          onClick={onOpenPrintModal}
          className="inline-flex items-center gap-2 rounded-xl border border-[#0F2B5B]/25 bg-white hover:border-[#0F2B5B] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-[#0F2B5B] transition-colors cursor-pointer"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Lernstoff drucken (SW)</span>
        </button>
      </div>

      {/* 1. Grammatik */}
      {lernstoffTab === 'grammatik' && (
        <div className="space-y-4">
          {OESD_B2_GRAMMAR_UNITS.map((unit) => (
            <article
              key={unit.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
            >
              <div>
                <h3 className="text-base font-extrabold text-[#0F2B5B]">{unit.title}</h3>
                <p className="text-xs sm:text-sm text-slate-700 mt-1">{unit.summaryDe}</p>
                <p dir="rtl" lang="ar" className="text-xs font-bold text-[#9A6F00] mt-1 text-left">
                  {unit.summaryAr}
                </p>
              </div>
              <ul className="space-y-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 text-xs sm:text-sm text-slate-700">
                {unit.rules.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="text-[#D4AF37] font-black">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {unit.examples.map((ex) => (
                  <div
                    key={ex.de}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-1"
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#0F2B5B]">{ex.de}</p>
                    <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 text-right">
                      {ex.ar}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 2. Wortschatz */}
      {lernstoffTab === 'wortschatz' && (
        <div className="space-y-4">
          {OESD_B2_VOCAB_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                <h3 className="text-base font-extrabold text-[#0F2B5B]">{topic.titleDe}</h3>
                <span dir="rtl" lang="ar" className="text-xs font-bold text-[#9A6F00]">
                  {topic.titleAr}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topic.words.map((w) => (
                  <div
                    key={w.de}
                    className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs sm:text-sm font-extrabold text-[#0F2B5B]">{w.de}</p>
                      <span dir="rtl" lang="ar" className="text-xs font-bold text-[#9A6F00]">
                        {w.ar}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{w.example}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 3. Redemittel */}
      {lernstoffTab === 'redemittel' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {OESD_B2_REDEMITTEL.map((group) => (
            <article
              key={group.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
            >
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B5B]">
                  {group.titleDe}
                </h3>
                <p dir="rtl" lang="ar" className="text-xs font-bold text-[#9A6F00] text-left">
                  {group.titleAr}
                </p>
              </div>
              <div className="space-y-2.5">
                {group.phrases.map((phrase) => (
                  <div
                    key={phrase.de}
                    className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3 space-y-1"
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#0F2B5B]">{phrase.de}</p>
                    <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 text-right">
                      {phrase.ar}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 4. D/A/CH */}
      {lernstoffTab === 'dach' && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200">
            <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B5B]">
              D / A / CH – Standardvarianten im ÖSD B2
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Wichtige Wörter aus Österreich und der Schweiz, die in ÖSD-B2-Lese- und Hörtexten häufig vorkommen.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-4 font-extrabold">Deutschland (D)</th>
                  <th className="py-2.5 px-4 font-extrabold">Österreich (A)</th>
                  <th className="py-2.5 px-4 font-extrabold">Schweiz (CH)</th>
                  <th className="py-2.5 px-4 font-extrabold text-right">Arabisch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {OESD_B2_DACH_ENTRIES.map((row) => (
                  <tr key={row.de} className="hover:bg-[#F8FAFC]/80">
                    <td className="py-2.5 px-4 font-extrabold text-[#0F2B5B]">{row.de}</td>
                    <td className="py-2.5 px-4 font-semibold text-slate-700">{row.at}</td>
                    <td className="py-2.5 px-4 font-semibold text-slate-700">{row.ch}</td>
                    <td dir="rtl" lang="ar" className="py-2.5 px-4 text-right font-bold text-[#9A6F00]">
                      {row.ar}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
