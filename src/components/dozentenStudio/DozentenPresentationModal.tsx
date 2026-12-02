import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  DozentenDetailedSection,
  DozentenExerciseItem,
  DozentenGrammarTable,
  DozentenRuleStep,
  DozentenSpecialCase,
  DozentenStudioLesson,
} from '../../types/dozentenStudio';
import {
  formatExerciseNumber,
  formatWorksheetHeader,
  groupDozentenExercisesIntoBlocks,
  parseHighlightedTokens,
} from '../../utils/dozentenStudioLogic';

interface DozentenPresentationModalProps {
  lesson: DozentenStudioLesson;
  onClose: () => void;
}

type FontScale = 'normal' | 'large' | 'xlarge';

type PresentationSlide =
  | { kind: 'intro' }
  | { kind: 'table'; table: DozentenGrammarTable }
  | { kind: 'detailedSection'; section: DozentenDetailedSection }
  | { kind: 'specialCases'; cases: DozentenSpecialCase[] }
  | { kind: 'rule'; rule: DozentenRuleStep }
  | { kind: 'mistakes' }
  | { kind: 'examples' }
  | { kind: 'exercise'; exercise: DozentenExerciseItem };

function HighlightText({ text }: { text: string }) {
  const parts = parseHighlightedTokens(text);
  return (
    <>
      {parts.map((seg, idx) =>
        seg.highlighted ? (
          <mark
            key={idx}
            className="rounded bg-[#FBBF24] px-1.5 py-0.5 font-extrabold text-[#0B1426]"
          >
            {seg.text}
          </mark>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </>
  );
}

export function DozentenPresentationModal({
  lesson,
  onClose,
}: DozentenPresentationModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [fontScale, setFontScale] = useState<FontScale>('large');
  const [revealedSolution, setRevealedSolution] = useState(false);

  const supportDir = lesson.supportLang === 'ar' ? 'rtl' : 'ltr';

  const blockMetaByNumber = useMemo(() => {
    const map = new Map<number, ReturnType<typeof groupDozentenExercisesIntoBlocks>[number]>();
    for (const b of groupDozentenExercisesIntoBlocks(lesson.exercises)) {
      map.set(b.blockNumber, b);
    }
    return map;
  }, [lesson.exercises]);

  const slides = useMemo<PresentationSlide[]>(() => {
    const list: PresentationSlide[] = [];
    if (lesson.includeLesson && lesson.lessonPart) {
      list.push({ kind: 'intro' });
      for (const table of lesson.lessonPart.tables) {
        list.push({ kind: 'table', table });
      }
      if (lesson.lessonPart.detailedSections) {
        for (const section of lesson.lessonPart.detailedSections) {
          list.push({ kind: 'detailedSection', section });
        }
      }
      if (lesson.lessonPart.specialCases && lesson.lessonPart.specialCases.length > 0) {
        list.push({ kind: 'specialCases', cases: lesson.lessonPart.specialCases });
      }
      for (const rule of lesson.lessonPart.rules) {
        list.push({ kind: 'rule', rule });
      }
      if (
        lesson.lessonPart.merksaetze.length > 0 ||
        lesson.lessonPart.typicalMistakes.length > 0
      ) {
        list.push({ kind: 'mistakes' });
      }
      if (lesson.lessonPart.examples.length > 0) {
        list.push({ kind: 'examples' });
      }
    }
    if (lesson.includeExercises) {
      for (const ex of lesson.exercises) {
        list.push({ kind: 'exercise', exercise: ex });
      }
    }
    if (list.length === 0) {
      list.push({ kind: 'intro' });
    }
    return list;
  }, [lesson]);

  const currentSlide = slides[Math.min(slideIndex, slides.length - 1)];

  const goPrev = () => {
    setRevealedSolution(false);
    setSlideIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setRevealedSolution(false);
    setSlideIndex((prev) => Math.min(slides.length - 1, prev + 1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setRevealedSolution(false);
        setSlideIndex((prev) => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setRevealedSolution(false);
        setSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, slides.length]);

  const speakGerman = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\[\[|\]\]/g, '');
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'de-DE';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  const titleSizeClass =
    fontScale === 'xlarge'
      ? 'text-3xl sm:text-5xl'
      : fontScale === 'large'
        ? 'text-2xl sm:text-4xl'
        : 'text-xl sm:text-3xl';

  const bodySizeClass =
    fontScale === 'xlarge'
      ? 'text-xl sm:text-2xl leading-relaxed'
      : fontScale === 'large'
        ? 'text-lg sm:text-xl leading-relaxed'
        : 'text-base sm:text-lg leading-relaxed';

  return (
    <div
      data-testid="dozenten-presentation-modal"
      className="fixed inset-0 z-50 flex flex-col bg-[#0B1426] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Präsentationsmodus"
    >
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0F1B33] px-5 py-3.5">
        <div className="min-w-0">
          <div className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            GoGermany Präsentationsmodus · Niveau {lesson.level}
          </div>
          <div className="truncate text-sm font-bold text-white">{lesson.title}</div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs">
            {(
              [
                { id: 'normal', label: 'A' },
                { id: 'large', label: 'A+' },
                { id: 'xlarge', label: 'A++' },
              ] as const
            ).map((sz) => (
              <button
                key={sz.id}
                type="button"
                onClick={() => setFontScale(sz.id)}
                className={`rounded-md px-2.5 py-1 font-bold cursor-pointer ${
                  fontScale === sz.id ? 'bg-[#FBBF24] text-[#0B1426]' : 'text-slate-200'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>

          <span className="px-2 text-xs font-semibold text-slate-300 tabular-nums">
            Folie {slideIndex + 1} / {slides.length}
          </span>

          <button
            type="button"
            data-testid="dozenten-presentation-close"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Beenden</span>
          </button>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="flex-1 overflow-y-auto px-6 py-8 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          {currentSlide.kind === 'intro' && (
            <div className="space-y-6">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                {lesson.categoryLabel} · Niveau {lesson.level}
              </div>
              <h1 className={`${titleSizeClass} font-extrabold tracking-tight text-white`}>
                {lesson.title}
              </h1>
              {lesson.lessonPart?.introDe && (
                <p className={`${bodySizeClass} text-slate-100`}>
                  <HighlightText text={lesson.lessonPart.introDe} />
                </p>
              )}
              {lesson.lessonPart?.introSupport && (
                <p
                  dir={supportDir}
                  className={`${bodySizeClass} rounded-xl border border-white/10 bg-white/5 p-4 text-slate-200`}
                >
                  {lesson.lessonPart.introSupport}
                </p>
              )}
              {lesson.lessonPart && lesson.lessonPart.learningGoals.length > 0 && (
                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <div className="mb-3 text-sm font-bold uppercase tracking-wider text-[#FBBF24]">
                    Lernziele dieser Stunde
                  </div>
                  <ul className={`space-y-2 ${bodySizeClass} text-slate-100`}>
                    {lesson.lessonPart.learningGoals.map((goal, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-extrabold text-[#FBBF24]">✓</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {currentSlide.kind === 'rule' && (
            <div className="space-y-6">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Regel · Schritt {currentSlide.rule.stepNumber}
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                {currentSlide.rule.title}
              </h2>
              <p className={`${bodySizeClass} text-slate-100`}>
                <HighlightText text={currentSlide.rule.explanationDe} />
              </p>
              {currentSlide.rule.explanationSupport && (
                <p
                  dir={supportDir}
                  className={`${bodySizeClass} rounded-xl border border-white/10 bg-white/5 p-4 text-slate-200`}
                >
                  {currentSlide.rule.explanationSupport}
                </p>
              )}
              {currentSlide.rule.formula && (
                <div className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 p-5 font-mono text-xl sm:text-2xl font-bold text-[#FDE047]">
                  {currentSlide.rule.formula}
                </div>
              )}
              {currentSlide.rule.signalWords && currentSlide.rule.signalWords.length > 0 && (
                <div>
                  <div className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-400">
                    Signalwörter / Endungen
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentSlide.rule.signalWords.map((w, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-[#FBBF24] px-3 py-1.5 text-base font-extrabold text-[#0B1426]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {currentSlide.kind === 'table' && (
            <div className="space-y-5">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Übersichtstabelle
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                {currentSlide.table.title}
              </h2>
              <div className="overflow-x-auto rounded-xl border border-white/15">
                <table className={`w-full border-collapse text-left ${bodySizeClass}`}>
                  <thead>
                    <tr className="bg-white/15 text-[#FBBF24]">
                      {currentSlide.table.headers.map((h, idx) => (
                        <th key={idx} className="border-b border-white/15 px-4 py-3 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {currentSlide.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-white/[0.03]' : ''}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-slate-100">
                            <HighlightText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {currentSlide.kind === 'detailedSection' && (
            <div className="space-y-5">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Detaillierte Einzelanalyse
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                {currentSlide.section.heading}
              </h2>
              {currentSlide.section.summaryDe && (
                <p className={`${bodySizeClass} text-slate-200`}>
                  <HighlightText text={currentSlide.section.summaryDe} />
                </p>
              )}
              {currentSlide.section.summarySupport && (
                <p dir={supportDir} className="text-base text-slate-300">
                  {currentSlide.section.summarySupport}
                </p>
              )}
              <div className="space-y-4">
                {currentSlide.section.usages.map((usage, uIdx) => (
                  <div
                    key={uIdx}
                    className="rounded-xl border border-white/15 bg-white/5 p-5 space-y-2.5"
                  >
                    <div className="text-lg font-extrabold text-[#FBBF24]">
                      ▸ {usage.meaningTitle}
                      {usage.meaningSupport && (
                        <span dir={supportDir} className="ml-2 text-sm font-normal text-slate-300">
                          ({usage.meaningSupport})
                        </span>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {usage.examples.map((ex, eIdx) => (
                        <li
                          key={eIdx}
                          className="flex items-start justify-between gap-3 text-slate-100"
                        >
                          <div className={bodySizeClass}>
                            <span className="mr-2 text-[#FBBF24]">•</span>
                            <HighlightText text={ex.sentence} />
                            {ex.contextNote && (
                              <span className="ml-2 text-base italic text-slate-300">
                                ({ex.contextNote})
                              </span>
                            )}
                            {ex.translationSupport && (
                              <div dir={supportDir} className="mt-0.5 text-sm text-slate-300">
                                {ex.translationSupport}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakGerman(ex.sentence)}
                            aria-label="Beispielsatz vorlesen"
                            className="shrink-0 rounded-lg border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide.kind === 'specialCases' && (
            <div className="space-y-5">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Vertiefung
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                Sonderfälle &amp; Ausnahmen
              </h2>
              <div className="space-y-4">
                {currentSlide.cases.map((sc, scIdx) => (
                  <div
                    key={scIdx}
                    className="rounded-xl border border-white/15 bg-white/5 p-5 space-y-2"
                  >
                    <div className="text-lg font-extrabold text-[#FBBF24]">{sc.title}</div>
                    <p className={`${bodySizeClass} text-slate-100`}>
                      <HighlightText text={sc.explanationDe} />
                    </p>
                    {sc.explanationSupport && (
                      <p dir={supportDir} className="text-base text-slate-300">
                        {sc.explanationSupport}
                      </p>
                    )}
                    {sc.examples.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {sc.examples.map((ex, eIdx) => (
                          <li key={eIdx} className={`${bodySizeClass} text-slate-200`}>
                            <span className="mr-2 font-bold text-[#FBBF24]">→</span>
                            <HighlightText text={ex} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide.kind === 'mistakes' && lesson.lessonPart && (
            <div className="space-y-6">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Achtung · Unterrichts-Tipps
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                Merksätze &amp; typische Fehler
              </h2>
              {lesson.lessonPart.merksaetze.length > 0 && (
                <div className="space-y-2 rounded-xl border border-[#FBBF24]/30 bg-[#FBBF24]/10 p-5">
                  {lesson.lessonPart.merksaetze.map((m, idx) => (
                    <div key={idx} className={`${bodySizeClass} text-amber-100`}>
                      • <HighlightText text={m} />
                    </div>
                  ))}
                </div>
              )}
              {lesson.lessonPart.typicalMistakes.length > 0 && (
                <div className="space-y-3">
                  {lesson.lessonPart.typicalMistakes.map((err, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-1.5"
                    >
                      <div className={`${bodySizeClass} text-rose-300 line-through`}>
                        ✗ {err.wrong}
                      </div>
                      <div className={`${bodySizeClass} font-bold text-emerald-300`}>
                        ✓ {err.correct}
                      </div>
                      {err.tipDe && <div className="text-base text-slate-300">{err.tipDe}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {currentSlide.kind === 'examples' && lesson.lessonPart && (
            <div className="space-y-5">
              <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24]">
                Praxis im Unterricht
              </div>
              <h2 className={`${titleSizeClass} font-extrabold text-white`}>
                Alltagsnahe Beispielsätze
              </h2>
              <div className="space-y-3">
                {lesson.lessonPart.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/15 bg-white/5 p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className={`${bodySizeClass} text-white`}>
                        <span className="mr-2 font-bold text-[#FBBF24] tabular-nums">
                          {idx + 1}.
                        </span>
                        <HighlightText text={ex.german} />
                      </div>
                      {ex.translationSupport && (
                        <div dir={supportDir} className="text-base text-slate-300">
                          {ex.translationSupport}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakGerman(ex.german)}
                      aria-label="Beispielsatz vorlesen"
                      className="shrink-0 rounded-lg border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide.kind === 'exercise' && (() => {
            const ex = currentSlide.exercise;
            const blockMeta = blockMetaByNumber.get(ex.blockNumber ?? 1);
            const numLabel = formatExerciseNumber(ex.number);
            const answerCols =
              blockMeta?.tableColumns && blockMeta.tableColumns.length >= 2
                ? blockMeta.tableColumns.slice(1)
                : [];
            return (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-slate-400">
                      {formatWorksheetHeader(lesson.level, lesson.topic, 1)}
                    </div>
                    <div className="text-sm font-bold uppercase tracking-widest text-[#FBBF24] tabular-nums">
                      {ex.blockTitle
                        ? `${ex.blockTitle} · Nr. ${numLabel}.`
                        : `Aufgabe ${numLabel}. von ${formatExerciseNumber(lesson.exercises.length)}. · ${ex.typeLabel}`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGerman(ex.prompt)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Vorlesen</span>
                  </button>
                </div>

                <div className="text-lg font-semibold text-slate-300">
                  {ex.blockInstruction || ex.instruction}
                </div>

                {blockMeta?.wordBank && blockMeta.wordBank.length > 0 && (
                  <div className="rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-sm sm:text-base font-semibold text-amber-100">
                    <span className="mr-2 text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">
                      Wortkasten:
                    </span>
                    {blockMeta.wordBank.join(' · ')}
                  </div>
                )}

                {blockMeta?.tableColumns &&
                  blockMeta.tableColumns.length >= 2 &&
                  blockMeta.exampleRow &&
                  blockMeta.exampleRow.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-amber-400/35 bg-amber-400/10">
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-amber-400/25 text-[#FBBF24]">
                            <th className="px-3 py-2 font-bold">Muster</th>
                            {blockMeta.tableColumns.map((col, idx) => (
                              <th key={idx} className="px-3 py-2 font-bold">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="text-amber-50">
                            <td className="px-3 py-2 font-extrabold text-[#FBBF24]">Bsp.</td>
                            {blockMeta.tableColumns.map((_, idx) => (
                              <td key={idx} className="px-3 py-2 font-semibold">
                                {blockMeta.exampleRow?.[idx] || '—'}
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                <div
                  className={`${titleSizeClass} rounded-2xl border border-white/15 bg-white/5 p-6 font-bold text-white leading-snug`}
                >
                  <span className="mr-3 text-[#FBBF24] tabular-nums">{numLabel}.</span>
                  <HighlightText text={ex.prompt} />
                </div>

                {ex.options && ex.options.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ex.options.map((opt, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 ${bodySizeClass} font-semibold text-white`}
                      >
                        <span className="mr-2 font-extrabold text-[#FBBF24]">
                          {String.fromCharCode(65 + idx)})
                        </span>
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                {ex.hint && (
                  <div className="text-base text-slate-300">
                    Hinweis: <span className="font-semibold text-white">{ex.hint}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    data-testid="dozenten-presentation-reveal-btn"
                    onClick={() => setRevealedSolution((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-3 text-base font-extrabold text-[#0B1426] hover:bg-[#FDE047] cursor-pointer"
                  >
                    {revealedSolution ? (
                      <>
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                        <span>Lösung verbergen</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-5 w-5" aria-hidden="true" />
                        <span>Lösung einblenden</span>
                      </>
                    )}
                  </button>

                  {revealedSolution && (
                    <div className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-5 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                        Musterlösung · Nr. {numLabel}.
                      </div>
                      <div className={`${titleSizeClass} font-extrabold text-emerald-200`}>
                        {ex.answer}
                      </div>
                      {ex.answerColumns &&
                        answerCols.length === ex.answerColumns.length &&
                        answerCols.length > 0 && (
                          <div className="overflow-x-auto rounded-lg border border-emerald-400/30 bg-emerald-950/40">
                            <table className="w-full border-collapse text-left text-xs sm:text-sm">
                              <thead>
                                <tr className="border-b border-emerald-400/25 text-emerald-300">
                                  {answerCols.map((col, idx) => (
                                    <th key={idx} className="px-3 py-1.5 font-bold">
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="text-emerald-100 font-bold">
                                  {ex.answerColumns.map((val, idx) => (
                                    <td key={idx} className="px-3 py-2">
                                      {val}
                                    </td>
                                  ))}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        )}
                      {ex.explanation && (
                        <div className={`${bodySizeClass} text-emerald-100/90`}>
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </main>

      {/* Bottom Slide Navigation */}
      <footer className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0F1B33] px-5 py-3.5">
        <button
          type="button"
          onClick={goPrev}
          disabled={slideIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/20 disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück</span>
        </button>

        <div className="hidden flex-1 max-w-md sm:block">
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#FBBF24] transition-all"
              style={{ width: `${((slideIndex + 1) / slides.length) * 100}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={slideIndex >= slides.length - 1}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-4 py-2 text-sm font-extrabold text-[#0B1426] hover:bg-[#FDE047] disabled:opacity-35 cursor-pointer"
        >
          <span>Weiter</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}
