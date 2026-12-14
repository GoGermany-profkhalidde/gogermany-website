import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Loader2,
  PenLine,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  DafArticleBadge,
  GrammarLevel,
  GrammarPrintMode,
  GrammarTopic,
  GrammarTransformKind,
} from '../../types/dozentenGrammarStudio';
import {
  evaluateClozeAnswers,
  evaluateTransformAnswers,
  parseBoldSegments,
  speakGermanGrammarText,
  stopGermanGrammarSpeech,
  type ClozeEvaluationResult,
} from '../../utils/dozentenGrammarLogic';

export interface ActiveUmlautTarget {
  element: HTMLInputElement;
  applyValue: (nextValue: string) => void;
}

interface GrammarTopicArticleViewProps {
  topic: GrammarTopic;
  showArabic: boolean;
  isCompleted: boolean;
  onMarkCompleted: (topicId: string) => void;
  onPrintTopic: (topic: GrammarTopic, mode: GrammarPrintMode) => void;
  pdfExportingMode?: GrammarPrintMode | null;
  onFocusUmlautTarget: (target: ActiveUmlautTarget) => void;
}

export function getLevelBadgeClasses(level: GrammarLevel): string {
  switch (level) {
    case 'A1':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'A2':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'B1':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'B2':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'C1':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  }
}

function getDafBadgeClass(badge?: DafArticleBadge): string {
  if (!badge) return '';
  switch (badge) {
    case 'art-der':
      return 'gg-art-der';
    case 'art-die':
      return 'gg-art-die';
    case 'art-das':
      return 'gg-art-das';
    case 'art-pl':
      return 'gg-art-pl';
  }
}

function getTransformKindMeta(kind: GrammarTransformKind): {
  label: string;
  classes: string;
} {
  switch (kind) {
    case 'umformung':
      return {
        label: 'Umformung',
        classes: 'bg-sky-50 text-sky-800 border-sky-200',
      };
    case 'satzbau':
      return {
        label: 'Satzbau',
        classes: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      };
    case 'fehlerkorrektur':
      return {
        label: 'Fehlerkorrektur',
        classes: 'bg-amber-50 text-amber-900 border-amber-200',
      };
  }
}

export function GrammarTopicArticleView({
  topic,
  showArabic,
  isCompleted,
  onMarkCompleted,
  onPrintTopic,
  pdfExportingMode = null,
  onFocusUmlautTarget,
}: GrammarTopicArticleViewProps) {
  const [clozeValues, setClozeValues] = useState<string[]>(() =>
    topic.clozeExercise.items.map(() => '')
  );
  const [clozeResult, setClozeResult] = useState<ClozeEvaluationResult | null>(null);
  const [showedClozeSolutions, setShowedClozeSolutions] = useState(false);

  const [transformValues, setTransformValues] = useState<string[]>(() =>
    topic.transformExercise.items.map(() => '')
  );
  const [transformResult, setTransformResult] = useState<ClozeEvaluationResult | null>(null);
  const [showedTransformSolutions, setShowedTransformSolutions] = useState(false);

  const [mcSelections, setMcSelections] = useState<Record<number, number>>({});
  const [speakingExampleIdx, setSpeakingExampleIdx] = useState<number | null>(null);

  useEffect(() => {
    setClozeValues(topic.clozeExercise.items.map(() => ''));
    setClozeResult(null);
    setShowedClozeSolutions(false);
    setTransformValues(topic.transformExercise.items.map(() => ''));
    setTransformResult(null);
    setShowedTransformSolutions(false);
    setMcSelections({});
    setSpeakingExampleIdx(null);
    stopGermanGrammarSpeech();
  }, [topic.id, topic.clozeExercise.items, topic.transformExercise.items]);

  useEffect(() => {
    return () => {
      stopGermanGrammarSpeech();
    };
  }, []);

  const clozeCount = topic.clozeExercise.items.length;
  const transformCount = topic.transformExercise.items.length;
  const mcCount = topic.mcExercise.items.length;
  const totalTasks = clozeCount + transformCount + mcCount;

  const updateClozeAt = (idx: number, value: string) => {
    setClozeValues((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
    if (clozeResult) setClozeResult(null);
    if (showedClozeSolutions) setShowedClozeSolutions(false);
  };

  const updateTransformAt = (idx: number, value: string) => {
    setTransformValues((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
    if (transformResult) setTransformResult(null);
    if (showedTransformSolutions) setShowedTransformSolutions(false);
  };

  const handleCheckCloze = () => {
    const res = evaluateClozeAnswers(topic.clozeExercise.items, clozeValues);
    setClozeResult(res);
    setShowedClozeSolutions(false);
    if (res.isPerfect) {
      onMarkCompleted(topic.id);
    }
  };

  const handleShowClozeSolutions = () => {
    setClozeValues(topic.clozeExercise.items.map((item) => item.answer));
    setClozeResult({
      correctCount: clozeCount,
      total: clozeCount,
      isPerfect: true,
      statuses: topic.clozeExercise.items.map(() => 'correct'),
    });
    setShowedClozeSolutions(true);
  };

  const handleResetCloze = () => {
    setClozeValues(topic.clozeExercise.items.map(() => ''));
    setClozeResult(null);
    setShowedClozeSolutions(false);
  };

  const handleCheckTransform = () => {
    const res = evaluateTransformAnswers(topic.transformExercise.items, transformValues);
    setTransformResult(res);
    setShowedTransformSolutions(false);
    if (res.isPerfect) {
      onMarkCompleted(topic.id);
    }
  };

  const handleShowTransformSolutions = () => {
    setTransformValues(topic.transformExercise.items.map((item) => item.answer));
    setTransformResult({
      correctCount: transformCount,
      total: transformCount,
      isPerfect: true,
      statuses: topic.transformExercise.items.map(() => 'correct'),
    });
    setShowedTransformSolutions(true);
  };

  const handleResetTransform = () => {
    setTransformValues(topic.transformExercise.items.map(() => ''));
    setTransformResult(null);
    setShowedTransformSolutions(false);
  };

  const handleSpeakExample = (idx: number, textDe: string) => {
    if (speakingExampleIdx === idx) {
      stopGermanGrammarSpeech();
      setSpeakingExampleIdx(null);
      return;
    }
    setSpeakingExampleIdx(idx);
    const started = speakGermanGrammarText(textDe, () => {
      setSpeakingExampleIdx((prev) => (prev === idx ? null : prev));
    });
    if (!started) {
      setSpeakingExampleIdx(null);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm"
      data-testid="grammar-topic-article"
    >
      {/* Chapter Header */}
      <div className="border-b-2 border-slate-100 pb-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded border text-xs font-extrabold tracking-wide whitespace-nowrap ${getLevelBadgeClasses(
                topic.level
              )}`}
            >
              Niveau {topic.level}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {topic.category}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Abgeschlossen
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="grammar-article-pdf-exercises-btn"
              disabled={pdfExportingMode !== null}
              onClick={() => onPrintTopic(topic, 'exercises')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              title={`Nur die ${totalTasks} Übungsaufgaben ohne Lösungen als DIN-A4 PDF herunterladen`}
            >
              {pdfExportingMode === 'exercises' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" aria-hidden="true" />
                  PDF wird erstellt…
                </>
              ) : (
                '📝 Übungen (PDF)'
              )}
            </button>
            <button
              type="button"
              data-testid="grammar-article-pdf-solutions-btn"
              disabled={pdfExportingMode !== null}
              onClick={() => onPrintTopic(topic, 'solutions')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-700 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              title={`Nur das separate Lösungsblatt (alle ${totalTasks} Lösungen) als DIN-A4 PDF herunterladen`}
            >
              {pdfExportingMode === 'solutions' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  PDF wird erstellt…
                </>
              ) : (
                '🔑 Lösungen (PDF)'
              )}
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          {topic.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {topic.subtitle}
        </p>

        {/* Quick Jump Links */}
        <nav
          aria-label="Kapitelabschnitte"
          className="flex flex-wrap gap-2 mt-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('sec-regeln')}
            className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            1. Regeln &amp; Erklärung
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-tabelle')}
            className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            2. Übersichtstabelle
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-beispiele')}
            className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            3. Beispielsätze (🔊)
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('sec-uebungen')}
            className="text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer"
          >
            4. Interaktive Übungen ({totalTasks})
          </button>
        </nav>
      </div>

      {/* Summary Box */}
      <div className="bg-slate-50 border-l-4 border-slate-900 rounded-r-lg p-4 sm:p-5 mb-7">
        <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
          {topic.summaryDe}
        </p>
        {showArabic && topic.summaryAr && (
          <p
            dir="rtl"
            lang="ar"
            className="mt-3 pt-2.5 border-t border-slate-200 text-sm text-slate-700 leading-relaxed font-semibold"
          >
            {topic.summaryAr}
          </p>
        )}
      </div>

      {/* Section 1: Rules & Explanations */}
      <section id="sec-regeln" className="mb-8 scroll-mt-24">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
          1. Regeln &amp; Erklärung
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {topic.rules.map((rule, idx) => (
            <div
              key={`${topic.id}-rule-${idx}`}
              className="bg-slate-50/70 border border-slate-200 rounded-lg p-4"
            >
              <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                {rule.headingDe}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {rule.textDe}
              </p>
              {showArabic && rule.textAr && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-2 pt-2 border-t border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  {rule.textAr}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Yellow Achtung – Typische Fehler Box */}
        {topic.mistakes.length > 0 && (
          <div className="mt-4 bg-amber-50 border border-amber-300 border-l-4 border-l-amber-500 rounded-lg p-4">
            <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
              Achtung – Typische Fehler in Prüfungen vermeiden
            </div>
            <ul className="space-y-2.5 text-sm">
              {topic.mistakes.map((m, idx) => (
                <li key={`${topic.id}-mistake-${idx}`} className="text-amber-950 leading-relaxed">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="line-through text-red-700 font-semibold">
                      ✗ {m.wrong}
                    </span>
                    <span className="text-emerald-800 font-bold">
                      ✓ {m.right}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-900/90 mt-0.5">
                    {m.reasonDe}
                  </p>
                  {showArabic && m.reasonAr && (
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs sm:text-sm text-amber-950/90 mt-1"
                    >
                      {m.reasonAr}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Section 2: DaF Color-Coded Overview Table */}
      <section id="sec-tabelle" className="mb-8 scroll-mt-24">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
          2. Übersichtstabelle ({topic.table.captionDe})
        </h2>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                {topic.table.headers.map((header, idx) => (
                  <th
                    key={`${topic.id}-th-${idx}`}
                    className="px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {topic.table.rows.map((row, rIdx) => (
                <tr
                  key={`${topic.id}-tr-${rIdx}`}
                  className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                >
                  <th
                    scope="row"
                    className="px-3.5 py-2.5 font-bold text-slate-900 whitespace-nowrap"
                  >
                    {row.label}
                  </th>
                  {row.cells.map((cell, cIdx) => {
                    const badgeClass = getDafBadgeClass(cell.badge);
                    return (
                      <td
                        key={`${topic.id}-td-${rIdx}-${cIdx}`}
                        className="px-3.5 py-2.5 text-slate-700"
                      >
                        {badgeClass ? (
                          <span className={badgeClass}>{cell.text}</span>
                        ) : (
                          cell.text
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Everyday Example Sentences with compact de-DE Audio Button */}
      <section id="sec-beispiele" className="mb-8 scroll-mt-24">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
          3. Beispielsätze aus dem Alltag
        </h2>

        <div className="space-y-2.5">
          {topic.examples.map((ex, idx) => {
            const segments = parseBoldSegments(ex.de);
            const isSpeaking = speakingExampleIdx === idx;
            return (
              <div
                key={`${topic.id}-ex-${idx}`}
                className="border border-slate-200 rounded-lg px-4 py-3 bg-white hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-start gap-2.5 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleSpeakExample(idx, ex.de)}
                      aria-label={
                        isSpeaking
                          ? `Vorlesen für Beispielsatz ${idx + 1} stoppen`
                          : `Beispielsatz ${idx + 1} auf Deutsch vorlesen`
                      }
                      aria-pressed={isSpeaking}
                      className={`mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-md border text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-red-50 hover:border-red-300 hover:text-red-700'
                      }`}
                      title="Beispielsatz vorlesen (de-DE)"
                    >
                      {isSpeaking ? (
                        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                      <span className="inline-block text-xs font-extrabold text-red-600 mr-2 tabular-nums">
                        {idx + 1}.
                      </span>
                      {segments.map((seg, sIdx) =>
                        seg.bold ? (
                          <strong
                            key={sIdx}
                            className="font-extrabold text-slate-900 bg-amber-100/70 px-1 rounded"
                          >
                            {seg.text}
                          </strong>
                        ) : (
                          <span key={sIdx}>{seg.text}</span>
                        )
                      )}
                    </p>
                  </div>

                  {ex.note && (
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded whitespace-nowrap">
                      {ex.note}
                    </span>
                  )}
                </div>
                {showArabic && ex.ar && (
                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-1.5 text-xs sm:text-sm text-slate-600"
                  >
                    {ex.ar}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 30 Interactive Exercises (Teil A 15 + Teil B 10 + Teil C 5) */}
      <section id="sec-uebungen" className="scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-red-600 inline-block" aria-hidden="true" />
            4. Interaktive Online-Übungen ({totalTasks} Aufgaben)
          </h2>
          <span className="text-xs font-bold text-slate-500 tabular-nums">
            {clozeCount} Lückentext + {transformCount} Satzbau/Umformung + {mcCount} Multiple Choice
          </span>
        </div>

        {/* Teil A: 15 Cloze Inputs */}
        <div
          className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 mb-6"
          data-testid="grammar-part-a"
        >
          <div className="flex items-start gap-2.5 mb-4">
            <BookOpen className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                Teil A: Lückentext (Aufgaben 1–{clozeCount})
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {topic.clozeExercise.instructionDe}
              </p>
              {showArabic && topic.clozeExercise.instructionAr && (
                <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-slate-600 mt-1">
                  {topic.clozeExercise.instructionAr}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            {topic.clozeExercise.items.map((item, idx) => {
              const status = clozeResult?.statuses[idx];
              const inputBorderClass =
                status === 'correct'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                  : status === 'incorrect'
                  ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                  : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

              return (
                <div
                  key={`${topic.id}-cloze-${idx}`}
                  className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 leading-8 flex flex-wrap items-center gap-x-1.5 gap-y-1"
                >
                  <span>{item.before}</span>
                  <input
                    type="text"
                    value={clozeValues[idx] ?? ''}
                    aria-label={`Lücke ${idx + 1} (${topic.title})`}
                    placeholder={item.hint || '...'}
                    onChange={(e) => updateClozeAt(idx, e.target.value)}
                    onFocus={(e) =>
                      onFocusUmlautTarget({
                        element: e.currentTarget,
                        applyValue: (nextVal) => updateClozeAt(idx, nextVal),
                      })
                    }
                    className={`inline-block w-36 sm:w-44 px-2.5 py-0.5 rounded-md border-2 text-sm transition-colors focus:outline-none ${inputBorderClass}`}
                  />
                  <span>{item.after}</span>
                  {status === 'incorrect' && (
                    <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      Lösung: {item.answer}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Teil A Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCheckCloze}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              ✓ Teil A prüfen
            </button>
            <button
              type="button"
              onClick={handleShowClozeSolutions}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              Lösungen anzeigen
            </button>
            <button
              type="button"
              onClick={handleResetCloze}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Zurücksetzen
            </button>
          </div>

          {clozeResult && (
            <div
              role="status"
              className={`mt-4 rounded-lg px-4 py-3 text-sm font-bold border tabular-nums ${
                clozeResult.isPerfect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              {showedClozeSolutions
                ? `Alle ${clozeResult.total} Lösungen aus Teil A wurden eingeblendet. Versuchen Sie die Übung anschließend noch einmal selbstständig.`
                : clozeResult.isPerfect
                ? `🎉 Ausgezeichnet! ${clozeResult.correctCount} von ${clozeResult.total} Lücken in Teil A richtig – Kapitel als abgeschlossen markiert!`
                : `Ergebnis Teil A: ${clozeResult.correctCount} von ${clozeResult.total} Lücken richtig. Korrigieren Sie die rot markierten Felder und prüfen Sie erneut.`}
            </div>
          )}
        </div>

        {/* Teil B: 10 Satzbau / Umformung / Fehlerkorrektur */}
        <div
          className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 mb-6"
          data-testid="grammar-part-b"
        >
          <div className="flex items-start gap-2.5 mb-4">
            <PenLine className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                Teil B: Satzbau, Umformung &amp; Fehlerkorrektur (Aufgaben {clozeCount + 1}–{clozeCount + transformCount})
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {topic.transformExercise.instructionDe}
              </p>
              {showArabic && topic.transformExercise.instructionAr && (
                <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-slate-600 mt-1">
                  {topic.transformExercise.instructionAr}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {topic.transformExercise.items.map((item, idx) => {
              const taskNumber = clozeCount + idx + 1;
              const status = transformResult?.statuses[idx];
              const kindMeta = getTransformKindMeta(item.kind);
              const inputBorderClass =
                status === 'correct'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                  : status === 'incorrect'
                  ? 'border-red-600 bg-red-50 text-red-900 font-bold'
                  : 'border-slate-300 bg-white text-slate-900 focus:border-red-600';

              return (
                <div
                  key={`${topic.id}-transform-${idx}`}
                  className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="text-red-600 font-extrabold mr-1.5 tabular-nums">
                        {taskNumber}.
                      </span>
                      {item.promptDe}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-bold whitespace-nowrap ${kindMeta.classes}`}
                    >
                      {kindMeta.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={transformValues[idx] ?? ''}
                      aria-label={`Aufgabe ${taskNumber} Satzbau oder Umformung (${topic.title})`}
                      placeholder={item.hint ? `Hinweis: ${item.hint}` : 'Korrekte Lösung eingeben...'}
                      onChange={(e) => updateTransformAt(idx, e.target.value)}
                      onFocus={(e) =>
                        onFocusUmlautTarget({
                          element: e.currentTarget,
                          applyValue: (nextVal) => updateTransformAt(idx, nextVal),
                        })
                      }
                      className={`flex-1 min-w-[220px] px-3 py-1.5 rounded-md border-2 text-sm transition-colors focus:outline-none ${inputBorderClass}`}
                    />
                    {status === 'incorrect' && (
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                        Musterlösung: {item.answer}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Teil B Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCheckTransform}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              ✓ Teil B prüfen
            </button>
            <button
              type="button"
              onClick={handleShowTransformSolutions}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              Teil B Lösungen anzeigen
            </button>
            <button
              type="button"
              onClick={handleResetTransform}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Teil B zurücksetzen
            </button>
          </div>

          {transformResult && (
            <div
              role="status"
              className={`mt-4 rounded-lg px-4 py-3 text-sm font-bold border tabular-nums ${
                transformResult.isPerfect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              {showedTransformSolutions
                ? `Alle ${transformResult.total} Musterlösungen aus Teil B wurden eingeblendet.`
                : transformResult.isPerfect
                ? `🎉 Perfekt! Alle ${transformResult.correctCount} von ${transformResult.total} Umformungen in Teil B sind richtig!`
                : `Ergebnis Teil B: ${transformResult.correctCount} von ${transformResult.total} richtig. Vergleichen Sie die Musterlösungen und probieren Sie es erneut.`}
            </div>
          )}
        </div>

        {/* Teil C: 5 Multiple-Choice Questions (telc / Goethe Format) */}
        <div
          className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6"
          data-testid="grammar-part-c"
        >
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-1">
            Teil C: Multiple Choice im Prüfungsformat (Aufgaben {clozeCount + transformCount + 1}–{totalTasks})
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-4">
            {topic.mcExercise.instructionDe}
          </p>

          <div className="space-y-4">
            {topic.mcExercise.items.map((mc, qIdx) => {
              const selectedIdx = mcSelections[qIdx];
              const isAnswered = typeof selectedIdx === 'number';
              const isCorrect = selectedIdx === mc.correctIndex;
              const taskNumber = clozeCount + transformCount + qIdx + 1;

              return (
                <div
                  key={`${topic.id}-mc-${qIdx}`}
                  className="bg-white border border-slate-200 rounded-lg p-4"
                >
                  <p className="text-sm sm:text-[15px] font-bold text-slate-900 mb-3">
                    <span className="text-red-600 mr-1.5 tabular-nums">
                      {taskNumber}.
                    </span>
                    {mc.question}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {mc.options.map((opt, oIdx) => {
                      const chosen = selectedIdx === oIdx;
                      const rightOption = oIdx === mc.correctIndex;
                      let btnClasses =
                        'border-slate-300 bg-white hover:bg-slate-50 text-slate-800';
                      if (isAnswered) {
                        if (rightOption) {
                          btnClasses =
                            'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                        } else if (chosen && !rightOption) {
                          btnClasses =
                            'border-red-600 bg-red-50 text-red-900 font-bold';
                        } else {
                          btnClasses =
                            'border-slate-200 bg-slate-50 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={`${topic.id}-mc-${qIdx}-opt-${oIdx}`}
                          type="button"
                          onClick={() =>
                            setMcSelections((prev) => ({
                              ...prev,
                              [qIdx]: oIdx,
                            }))
                          }
                          aria-pressed={chosen}
                          className={`px-3.5 py-2 rounded-lg border-2 text-sm font-semibold transition-colors cursor-pointer ${btnClasses}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-900'
                      }`}
                    >
                      <p className="font-bold">
                        {isCorrect ? '✓ Richtig! ' : '✗ Nicht ganz. '}
                        <span className="font-normal">{mc.explanationDe}</span>
                      </p>
                      {showArabic && mc.explanationAr && (
                        <p dir="rtl" lang="ar" className="mt-1 text-slate-800 font-medium">
                          {mc.explanationAr}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
