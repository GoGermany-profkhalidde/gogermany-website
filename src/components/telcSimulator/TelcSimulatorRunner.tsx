import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  Eye,
  FileCheck2,
  ListChecks,
  PenTool,
  XCircle,
} from 'lucide-react';
import {
  TelcExamEvaluation,
  TelcObjectivePartId,
  TelcPartEvaluation,
  TelcSimAnswers,
  TelcSimExamSet,
  TelcSimMode,
  TelcSimPartId,
} from '../../types/telcSimulator';
import {
  countAnsweredObjectiveItems,
  countGermanWords,
  createEmptyTelcAnswers,
  evaluateTelcExam,
  evaluateTelcPart,
  formatCountdownMMSS,
  formatPointsDE,
  getTelcScoringRules,
  insertTextAtCursor,
} from '../../utils/telcSimulatorEngine';
import { TelcResultsDashboard } from './TelcResultsDashboard';
import { usePauseSelectionTranslateInExam } from '../../hooks/useSelectionTranslate';
import { SelectionTranslateToggle } from '../translate/SelectionTranslateToggle';

interface TelcSimulatorRunnerProps {
  exam: TelcSimExamSet;
  mode: TelcSimMode;
  initialPart?: TelcSimPartId;
  onBackToHub: () => void;
  onCompleteEvaluation?: (evaluation: TelcExamEvaluation) => void;
}

const UMLAUT_CHARS = ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß'];

export const TelcSimulatorRunner: React.FC<TelcSimulatorRunnerProps> = ({
  exam,
  mode,
  initialPart = 'lv1',
  onBackToHub,
  onCompleteEvaluation,
}) => {
  const scoringRules = useMemo(() => getTelcScoringRules(exam.level), [exam.level]);
  const [activePart, setActivePart] = useState<TelcSimPartId>(initialPart);
  const [mobilePane, setMobilePane] = useState<'texts' | 'tasks'>('texts');
  const [answers, setAnswers] = useState<TelcSimAnswers>(() => createEmptyTelcAnswers());
  const [checkedParts, setCheckedParts] = useState<
    Partial<Record<TelcObjectivePartId, TelcPartEvaluation>>
  >({});
  const [saSampleRevealed, setSaSampleRevealed] = useState(false);
  const [finalEvaluation, setFinalEvaluation] = useState<TelcExamEvaluation | null>(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Im Modus "Echte Prüfungssimulation" wird Markieren & Übersetzen automatisch pausiert
  usePauseSelectionTranslateInExam(mode === 'exam' && !finalEvaluation, 'telc-simulator-exam');

  // Authentic 2-phase telc exam countdown timer: Phase 1 = 90 min (LV + SB), Phase 2 = 30 min (Schreiben)
  const lvSbSeconds = (exam.durationMinutes || 90) * 60;
  const writingSeconds = (exam.sa.durationMinutes || 30) * 60;
  const [examPhase, setExamPhase] = useState<'lv_sb' | 'writing'>(
    initialPart === 'sa' ? 'writing' : 'lv_sb'
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(
    initialPart === 'sa' ? writingSeconds : lvSbSeconds
  );

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const autoSubmittedRef = useRef(false);

  const handleTransitionToWritingPhase = () => {
    setExamPhase('writing');
    setActivePart('sa');
    setSecondsLeft(writingSeconds);
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (mode !== 'exam' || finalEvaluation) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [mode, finalEvaluation, examPhase]);

  const handleFinalizeExam = () => {
    const evaluation = evaluateTelcExam(exam, answers, mode);
    setFinalEvaluation(evaluation);
    setShowSubmitConfirm(false);
    onCompleteEvaluation?.(evaluation);
  };

  useEffect(() => {
    if (mode !== 'exam' || secondsLeft !== 0 || finalEvaluation) return;
    if (examPhase === 'lv_sb') {
      handleTransitionToWritingPhase();
      return;
    }
    if (!autoSubmittedRef.current) {
      autoSubmittedRef.current = true;
      handleFinalizeExam();
    }
  }, [mode, secondsLeft, finalEvaluation, examPhase]);

  const handleRestart = () => {
    setAnswers(createEmptyTelcAnswers());
    setCheckedParts({});
    setSaSampleRevealed(false);
    setFinalEvaluation(null);
    setShowSubmitConfirm(false);
    setActivePart('lv1');
    setMobilePane('texts');
    setExamPhase('lv_sb');
    setSecondsLeft(lvSbSeconds);
    autoSubmittedRef.current = false;
  };

  const progress = useMemo(() => countAnsweredObjectiveItems(exam, answers), [exam, answers]);

  // Maps of used letters for LV1, LV3, SB2 so already chosen items are visibly marked while remaining editable
  const lv1UsedMap = useMemo(() => {
    const map = new Map<string, number[]>();
    Object.entries(answers.lv1).forEach(([textId, letter]) => {
      if (!letter) return;
      const list = map.get(letter) ?? [];
      list.push(Number(textId));
      map.set(letter, list);
    });
    return map;
  }, [answers.lv1]);

  const lv3UsedMap = useMemo(() => {
    const map = new Map<string, string[]>();
    exam.lv3.situations.forEach((sit) => {
      const chosen = answers.lv3[sit.id];
      if (!chosen || chosen === 'X') return;
      const list = map.get(chosen) ?? [];
      list.push(sit.numberLabel);
      map.set(chosen, list);
    });
    return map;
  }, [answers.lv3, exam.lv3.situations]);

  const sb2UsedMap = useMemo(() => {
    const map = new Map<string, string[]>();
    exam.sb2.gaps.forEach((gap) => {
      const chosen = answers.sb2[gap.id];
      if (!chosen) return;
      const list = map.get(chosen) ?? [];
      list.push(gap.numberLabel);
      map.set(chosen, list);
    });
    return map;
  }, [answers.sb2, exam.sb2.gaps]);

  const handleCheckCurrentPart = (partId: TelcObjectivePartId) => {
    const partResult = evaluateTelcPart(exam, partId, answers);
    setCheckedParts((prev) => ({ ...prev, [partId]: partResult }));
  };

  const handleInsertUmlaut = (char: string) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : answers.sa.text.length;
    const end = el ? el.selectionEnd : answers.sa.text.length;
    const { nextText, nextCursor } = insertTextAtCursor(answers.sa.text, start, end, char);
    setAnswers((prev) => ({
      ...prev,
      sa: { ...prev.sa, text: nextText },
    }));
    window.requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(nextCursor, nextCursor);
      }
    });
  };

  // Render results dashboard once submitted
  if (finalEvaluation) {
    return (
      <TelcResultsDashboard
        evaluation={finalEvaluation}
        writingText={answers.sa.text}
        onRestart={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  const partTabs: {
    id: TelcSimPartId;
    label: string;
    pointsLabel: string;
    answeredCount: number;
    totalCount: number;
  }[] = [
    {
      id: 'lv1',
      label: 'LV Teil 1',
      pointsLabel: `${formatPointsDE(scoringRules.parts.lv1.maxPoints)} Pkt.`,
      answeredCount: exam.lv1.texts.filter((t) => Boolean(answers.lv1[t.id])).length,
      totalCount: exam.lv1.texts.length,
    },
    {
      id: 'lv2',
      label: 'LV Teil 2',
      pointsLabel: `${formatPointsDE(scoringRules.parts.lv2.maxPoints)} Pkt.`,
      answeredCount: exam.lv2.questions.filter((q) => Boolean(answers.lv2[q.id])).length,
      totalCount: exam.lv2.questions.length,
    },
    {
      id: 'lv3',
      label: 'LV Teil 3',
      pointsLabel: `${formatPointsDE(scoringRules.parts.lv3.maxPoints)} Pkt.`,
      answeredCount: exam.lv3.situations.filter((s) => Boolean(answers.lv3[s.id])).length,
      totalCount: exam.lv3.situations.length,
    },
    {
      id: 'sb1',
      label: 'SB Teil 1',
      pointsLabel: `${formatPointsDE(scoringRules.parts.sb1.maxPoints)} Pkt.`,
      answeredCount: exam.sb1.gaps.filter((g) => Boolean(answers.sb1[g.id])).length,
      totalCount: exam.sb1.gaps.length,
    },
    {
      id: 'sb2',
      label: 'SB Teil 2',
      pointsLabel: `${formatPointsDE(scoringRules.parts.sb2.maxPoints)} Pkt.`,
      answeredCount: exam.sb2.gaps.filter((g) => Boolean(answers.sb2[g.id])).length,
      totalCount: exam.sb2.gaps.length,
    },
    {
      id: 'sa',
      label: 'Schreiben',
      pointsLabel: `${exam.sa.durationMinutes} Min.`,
      answeredCount: countGermanWords(answers.sa.text) >= 20 ? 1 : 0,
      totalCount: 1,
    },
  ];

  const isTimerLow = mode === 'exam' && secondsLeft <= 600;
  const isTimerCritical = mode === 'exam' && secondsLeft <= 300;
  const currentPracticeResult =
    mode === 'practice' && activePart !== 'sa' ? checkedParts[activePart] : undefined;

  const selectedSaTopic =
    exam.sa.topics.find((t) => t.id === answers.sa.selectedTopicId) ?? exam.sa.topics[0];
  const saWordCount = countGermanWords(answers.sa.text);

  // Helper to render cloze text with highlighted inline gap markers
  const renderClozeText = (
    template: string,
    getGapDisplay: (gapId: number) => { label: string; filledValue?: string }
  ) => {
    const paragraphs = template.split(/\n\s*\n/);
    return paragraphs.map((paragraph, pIdx) => {
      const segments = paragraph.split(/(\{\{\d+\}\})/g);
      return (
        <p key={pIdx} className="text-[15.5px] leading-[1.85] text-slate-900">
          {segments.map((seg, sIdx) => {
            const match = seg.match(/^\{\{(\d+)\}\}$/);
            if (!match) return <React.Fragment key={sIdx}>{seg}</React.Fragment>;
            const gapId = Number(match[1]);
            const { label, filledValue } = getGapDisplay(gapId);
            return (
              <span
                key={sIdx}
                className={`mx-1 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-extrabold align-baseline ${
                  filledValue
                    ? 'border-[#0B1426] bg-[#0B1426] text-amber-300'
                    : 'border-amber-400 bg-amber-50 text-[#0B1426]'
                }`}
              >
                <span>[{label}]</span>
                <span>{filledValue || '_____'}</span>
              </span>
            );
          })}
        </p>
      );
    });
  };

  /* -------------------- LEFT PANE CONTENT (READING TEXTS / ADS / PROMPT) -------------------- */
  const renderLeftPane = () => {
    if (activePart === 'lv1') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Leseverstehen · Teil 1 (Globalverstehen) · 25 Punkte
            </p>
            <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.lv1.instruction}</p>
          </div>

          {exam.lv1.texts.map((item) => {
            const chosen = answers.lv1[item.id];
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1426] text-xs text-white">
                      {item.id}
                    </span>
                    Text {item.id}
                  </span>
                  {chosen && (
                    <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-[#0B1426]">
                      Gewählt: Überschrift {chosen}
                    </span>
                  )}
                </div>
                <p className="text-[15.5px] leading-[1.8] text-slate-900">{item.text}</p>
              </article>
            );
          })}
        </div>
      );
    }

    if (activePart === 'lv2') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Leseverstehen · Teil 2 (Detailverstehen) · 25 Punkte
            </p>
            <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.lv2.instruction}</p>
          </div>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
            <header className="border-b border-slate-200 pb-4 space-y-1.5">
              <h3 className="text-xl font-extrabold text-[#0B1426] leading-snug">
                {exam.lv2.title}
              </h3>
              {exam.lv2.subtitle && (
                <p className="text-sm font-medium text-slate-600">{exam.lv2.subtitle}</p>
              )}
            </header>

            <div className="space-y-4">
              {exam.lv2.paragraphs.map((para, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="mt-1 text-[11px] font-extrabold text-slate-400 select-none w-4 shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-[15.5px] leading-[1.82] text-slate-900">{para}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      );
    }

    if (activePart === 'lv3') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Leseverstehen · Teil 3 (Selektives Verstehen) · {formatPointsDE(scoringRules.parts.lv3.maxPoints)} Punkte
            </p>
            <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.lv3.instruction}</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {exam.lv3.ads.map((ad) => {
              const usedBy = lv3UsedMap.get(ad.letter) ?? [];
              return (
                <article
                  key={ad.letter}
                  className={`rounded-xl border p-4 transition ${
                    usedBy.length > 0
                      ? 'border-amber-300 bg-amber-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#C81E1E] text-xs font-extrabold text-white">
                        {ad.letter}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#0B1426]">{ad.title}</h4>
                    </div>
                    {usedBy.length > 0 && (
                      <span className="rounded-md bg-[#0B1426] px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
                        Zugeordnet: Sit. {usedBy.join(', ')}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">{ad.content}</p>
                </article>
              );
            })}
          </div>
        </div>
      );
    }

    if (activePart === 'sb1') {
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Sprachbausteine · Teil 1 (Grammatik) · 15 Punkte
            </p>
            <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.sb1.instruction}</p>
          </div>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B1426] border-b border-slate-200 pb-3">
              {exam.sb1.title}
            </h3>
            <div className="space-y-3.5">
              {renderClozeText(exam.sb1.textTemplate, (gapId) => {
                const gap = exam.sb1.gaps.find((g) => g.id === gapId);
                const chosen = answers.sb1[gapId];
                return {
                  label: gap?.numberLabel ?? String(gapId),
                  filledValue: chosen && gap ? gap.options[chosen] : undefined,
                };
              })}
            </div>
          </article>
        </div>
      );
    }

    if (activePart === 'sb2') {
      const wordMap = new Map(exam.sb2.wordBank.map((w) => [w.letter, w.word]));
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Sprachbausteine · Teil 2 (Wortschatz) · 15 Punkte
            </p>
            <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.sb2.instruction}</p>
          </div>

          {/* Word Bank a-o / A-O */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Wortkasten ({exam.sb2.wordBank[0]?.letter ?? 'a'}–
              {exam.sb2.wordBank[exam.sb2.wordBank.length - 1]?.letter ?? 'o'} · 5 Wörter bleiben übrig)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {exam.sb2.wordBank.map((w) => {
                const usedBy = sb2UsedMap.get(w.letter) ?? [];
                return (
                  <div
                    key={w.letter}
                    className={`flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs ${
                      usedBy.length > 0
                        ? 'border-amber-300 bg-amber-50 text-slate-500'
                        : 'border-slate-200 bg-[#F8FAFC] text-[#0B1426]'
                    }`}
                  >
                    <span className="font-extrabold">
                      <span className="text-[#C81E1E] mr-1">{w.letter})</span>
                      <span className={usedBy.length > 0 ? 'line-through' : ''}>{w.word}</span>
                    </span>
                    {usedBy.length > 0 && (
                      <span className="text-[10px] font-extrabold text-[#0B1426]">
                        #{usedBy.join(',')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B1426] border-b border-slate-200 pb-3">
              {exam.sb2.title}
            </h3>
            <div className="space-y-3.5">
              {renderClozeText(exam.sb2.textTemplate, (gapId) => {
                const gap = exam.sb2.gaps.find((g) => g.id === gapId);
                const chosenLetter = answers.sb2[gapId];
                return {
                  label: gap?.numberLabel ?? String(gapId),
                  filledValue: chosenLetter
                    ? `${chosenLetter}: ${wordMap.get(chosenLetter) ?? ''}`
                    : undefined,
                };
              })}
            </div>
          </article>
        </div>
      );
    }

    // Schriftlicher Ausdruck left pane: Topic selector & prompt
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-[#0B1426] p-4 text-white">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Schriftlicher Ausdruck · {exam.sa.durationMinutes} Minuten · {exam.sa.maxPoints ?? 45} Punkte
          </p>
          <p className="mt-1 text-sm text-slate-200 leading-relaxed">{exam.sa.instruction}</p>
        </div>

        {/* Topic Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {exam.sa.topics.map((topic) => {
            const active = answers.sa.selectedTopicId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                data-testid={`telc-sa-topic-${topic.id}`}
                onClick={() =>
                  setAnswers((prev) => ({
                    ...prev,
                    sa: { ...prev.sa, selectedTopicId: topic.id },
                  }))
                }
                className={`rounded-xl border p-4 text-left transition cursor-pointer ${
                  active
                    ? 'border-[#C81E1E] bg-red-50/60 ring-1 ring-[#C81E1E]'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C81E1E]">
                  Wahlthema {topic.id} · {topic.category}
                </span>
                <p className="mt-1 text-sm font-extrabold text-[#0B1426]">{topic.title}</p>
              </button>
            );
          })}
        </div>

        {/* Active Topic Details */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Ausgangssituation
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-900">
              {selectedSaTopic.situation}
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
              Material / Anzeige
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-900">
              {selectedSaTopic.sourceText}
            </p>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426] mb-2">
              Behandeln Sie alle vier Leitpunkte:
            </p>
            <ul className="space-y-2">
              {selectedSaTopic.bulletPoints.map((bp, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#0B1426] text-[11px] font-extrabold text-amber-300">
                    {idx + 1}
                  </span>
                  <span>{bp}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    );
  };

  /* -------------------- RIGHT PANE CONTENT (TASKS & CONTROLS) -------------------- */
  const renderPracticeFeedbackBanner = (partId: TelcObjectivePartId) => {
    if (mode !== 'practice') return null;
    const partEval = checkedParts[partId];
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-700">
            <p className="font-extrabold text-[#0B1426]">Übungsmodus: Sofortige Lösungskontrolle</p>
            <p>Prüfen Sie diesen Prüfungsteil direkt inklusive Begründung.</p>
          </div>
          <button
            type="button"
            data-testid={`telc-check-part-${partId}`}
            onClick={() => handleCheckCurrentPart(partId)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <Eye className="w-4 h-4 text-amber-300" />
            Lösungen prüfen
          </button>
        </div>

        {partEval && (
          <div
            data-testid={`telc-part-result-${partId}`}
            className={`rounded-lg border px-3.5 py-2.5 text-sm font-extrabold flex flex-wrap items-center justify-between gap-2 ${
              partEval.percentage >= 60
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-red-300 bg-red-50 text-red-900'
            }`}
          >
            <span>
              Ergebnis {partEval.shortLabel}: {partEval.correctCount} von {partEval.totalItems} richtig
            </span>
            <span>
              {formatPointsDE(partEval.earnedPoints)} / {formatPointsDE(partEval.maxPoints)} Punkte (
              {partEval.percentage.toFixed(1).replace('.', ',')} %)
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderRightPane = () => {
    if (activePart === 'lv1') {
      return (
        <div className="space-y-4">
          {/* Headings Reference A-J */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Überschriften (A–J) · Bereits vergebene werden markiert
            </p>
            <div className="space-y-1.5">
              {exam.lv1.headings.map((h) => {
                const usedBy = lv1UsedMap.get(h.letter) ?? [];
                return (
                  <div
                    key={h.letter}
                    className={`flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm ${
                      usedBy.length > 0
                        ? 'border-amber-300 bg-amber-50/70 text-slate-600'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-900'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="font-extrabold text-[#0B1426] shrink-0">{h.letter})</span>
                      <span className={usedBy.length > 0 ? 'line-through decoration-amber-500' : ''}>
                        {h.text}
                      </span>
                    </div>
                    {usedBy.length > 0 && (
                      <span className="shrink-0 rounded bg-[#0B1426] px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                        Text {usedBy.join(', ')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5 Assignment Cards */}
          <div className="space-y-3">
            {exam.lv1.texts.map((item) => {
              const chosen = answers.lv1[item.id] ?? '';
              const feedback = currentPracticeResult?.items.find((i) => i.itemId === item.id);
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 space-y-2.5 bg-white ${
                    feedback
                      ? feedback.isCorrect
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-red-300 bg-red-50/30'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`lv1-select-${item.id}`}
                      className="text-sm font-extrabold text-[#0B1426]"
                    >
                      Aufgabe {item.id}: Passende Überschrift für Text {item.id}
                    </label>
                    <select
                      id={`lv1-select-${item.id}`}
                      data-testid={`telc-lv1-select-${item.id}`}
                      value={chosen}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAnswers((prev) => ({
                          ...prev,
                          lv1: { ...prev.lv1, [item.id]: val },
                        }));
                      }}
                      className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-1.5 text-sm font-extrabold text-[#0B1426] focus:border-[#0B1426] focus:outline-none cursor-pointer"
                    >
                      <option value="">– Auswählen –</option>
                      {exam.lv1.headings.map((h) => {
                        const usedBy = lv1UsedMap.get(h.letter) ?? [];
                        const usedElsewhere = usedBy.some((id) => id !== item.id);
                        return (
                          <option key={h.letter} value={h.letter}>
                            {h.letter}
                            {usedElsewhere ? ` (bereits bei Text ${usedBy.join(',')})` : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Quick-click letter buttons */}
                  <div className="flex flex-wrap gap-1.5">
                    {exam.lv1.headings.map((h) => {
                      const isSelected = chosen === h.letter;
                      const usedElsewhere = (lv1UsedMap.get(h.letter) ?? []).some(
                        (id) => id !== item.id
                      );
                      return (
                        <button
                          key={h.letter}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              lv1: { ...prev.lv1, [item.id]: isSelected ? '' : h.letter },
                            }))
                          }
                          className={`h-8 w-8 rounded-lg text-xs font-extrabold border transition cursor-pointer ${
                            isSelected
                              ? 'border-[#0B1426] bg-[#0B1426] text-amber-300'
                              : usedElsewhere
                                ? 'border-amber-200 bg-amber-50 text-slate-400 hover:border-slate-400 hover:text-slate-700'
                                : 'border-slate-200 bg-white text-[#0B1426] hover:bg-slate-100'
                          }`}
                        >
                          {h.letter}
                        </button>
                      );
                    })}
                  </div>

                  {feedback && (
                    <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1">
                      <p
                        className={`font-extrabold inline-flex items-center gap-1 ${
                          feedback.isCorrect ? 'text-emerald-700' : 'text-[#C81E1E]'
                        }`}
                      >
                        {feedback.isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {feedback.isCorrect
                          ? 'Richtig (+5 Punkte)'
                          : `Falsch · Richtige Lösung: ${feedback.correctDisplay}`}
                      </p>
                      <p className="text-slate-700 leading-relaxed">{feedback.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {renderPracticeFeedbackBanner('lv1')}
        </div>
      );
    }

    if (activePart === 'lv2') {
      return (
        <div className="space-y-4">
          {exam.lv2.questions.map((q) => {
            const chosen = answers.lv2[q.id];
            const feedback = currentPracticeResult?.items.find((i) => i.itemId === q.id);
            return (
              <div
                key={q.id}
                className={`rounded-xl border bg-white p-4 space-y-3 ${
                  feedback
                    ? feedback.isCorrect
                      ? 'border-emerald-300'
                      : 'border-red-300'
                    : 'border-slate-200'
                }`}
              >
                <p className="text-sm font-extrabold text-[#0B1426]">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1426] text-xs text-white">
                    {q.numberLabel}
                  </span>
                  {q.question}
                </p>

                <div className="space-y-2">
                  {(['a', 'b', 'c'] as const).map((opt) => {
                    const isSelected = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        data-testid={`telc-lv2-q${q.id}-${opt}`}
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            lv2: { ...prev.lv2, [q.id]: opt },
                          }))
                        }
                        className={`w-full flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${
                          isSelected
                            ? 'border-[#0B1426] bg-[#0B1426] text-white font-bold'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isSelected
                              ? 'bg-amber-400 text-[#0B1426]'
                              : 'bg-white border border-slate-300 text-[#0B1426]'
                          }`}
                        >
                          {opt}
                        </span>
                        <span className="leading-snug">{q.options[opt]}</span>
                      </button>
                    );
                  })}
                </div>

                {feedback && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
                    <p
                      className={`font-extrabold inline-flex items-center gap-1 ${
                        feedback.isCorrect ? 'text-emerald-700' : 'text-[#C81E1E]'
                      }`}
                    >
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {feedback.isCorrect
                        ? 'Richtig (+5 Punkte)'
                        : `Falsch · Richtige Lösung: ${feedback.correctDisplay}`}
                    </p>
                    <p className="text-slate-700 leading-relaxed">{feedback.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          {renderPracticeFeedbackBanner('lv2')}
        </div>
      );
    }

    if (activePart === 'lv3') {
      const options = [...exam.lv3.ads.map((a) => a.letter), 'X'];
      return (
        <div className="space-y-3.5">
          {exam.lv3.situations.map((sit) => {
            const chosen = answers.lv3[sit.id] ?? '';
            const feedback = currentPracticeResult?.items.find((i) => i.itemId === sit.id);
            return (
              <div
                key={sit.id}
                className={`rounded-xl border bg-white p-4 space-y-3 ${
                  feedback
                    ? feedback.isCorrect
                      ? 'border-emerald-300'
                      : 'border-red-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-slate-900 leading-relaxed">
                    <span className="mr-2 inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[#0B1426] px-1.5 text-xs font-extrabold text-white">
                      {sit.numberLabel}
                    </span>
                    {sit.situation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {options.map((letter) => {
                    const isSelected = chosen === letter;
                    const usedElsewhere =
                      letter !== 'X' &&
                      (lv3UsedMap.get(letter) ?? []).some((lbl) => lbl !== sit.numberLabel);
                    return (
                      <button
                        key={letter}
                        type="button"
                        data-testid={`telc-lv3-s${sit.id}-${letter}`}
                        title={
                          letter === 'X'
                            ? 'Keine passende Anzeige'
                            : `Anzeige ${letter}`
                        }
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            lv3: { ...prev.lv3, [sit.id]: isSelected ? '' : letter },
                          }))
                        }
                        className={`h-8 min-w-8 px-2 rounded-lg text-xs font-extrabold border transition cursor-pointer ${
                          isSelected
                            ? letter === 'X'
                              ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                              : 'border-[#0B1426] bg-[#0B1426] text-amber-300'
                            : usedElsewhere
                              ? 'border-amber-200 bg-amber-50 text-slate-400 hover:border-slate-400 hover:text-slate-700'
                              : letter === 'X'
                                ? 'border-red-200 bg-red-50/50 text-[#C81E1E] hover:bg-red-100'
                                : 'border-slate-200 bg-white text-[#0B1426] hover:bg-slate-100'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>

                {feedback && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
                    <p
                      className={`font-extrabold inline-flex items-center gap-1 ${
                        feedback.isCorrect ? 'text-emerald-700' : 'text-[#C81E1E]'
                      }`}
                    >
                      {feedback.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {feedback.isCorrect
                        ? 'Richtig (+2,5 Punkte)'
                        : `Falsch · Richtige Lösung: ${feedback.correctDisplay}`}
                    </p>
                    <p className="text-slate-700 leading-relaxed">{feedback.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          {renderPracticeFeedbackBanner('lv3')}
        </div>
      );
    }

    if (activePart === 'sb1') {
      return (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exam.sb1.gaps.map((gap) => {
              const chosen = answers.sb1[gap.id];
              const feedback = currentPracticeResult?.items.find((i) => i.itemId === gap.id);
              return (
                <div
                  key={gap.id}
                  className={`rounded-xl border bg-white p-3.5 space-y-2.5 ${
                    feedback
                      ? feedback.isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                    Lücke {gap.numberLabel}
                  </p>
                  <div className="space-y-1.5">
                    {(['a', 'b', 'c'] as const).map((opt) => {
                      const isSelected = chosen === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          data-testid={`telc-sb1-g${gap.id}-${opt}`}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              sb1: { ...prev.sb1, [gap.id]: opt },
                            }))
                          }
                          className={`w-full flex items-center gap-2 rounded-lg border px-3 py-1.5 text-left text-sm transition cursor-pointer ${
                            isSelected
                              ? 'border-[#0B1426] bg-[#0B1426] text-amber-300 font-extrabold'
                              : 'border-slate-200 bg-[#F8FAFC] text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs font-extrabold opacity-75">{opt})</span>
                          <span>{gap.options[opt]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {feedback && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs space-y-1">
                      <p
                        className={`font-extrabold ${
                          feedback.isCorrect ? 'text-emerald-700' : 'text-[#C81E1E]'
                        }`}
                      >
                        {feedback.isCorrect
                          ? 'Richtig (+1,5 Pkt.)'
                          : `Lösung: ${feedback.correctDisplay}`}
                      </p>
                      <p className="text-slate-700 leading-snug">{feedback.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {renderPracticeFeedbackBanner('sb1')}
        </div>
      );
    }

    if (activePart === 'sb2') {
      return (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3">
            {exam.sb2.gaps.map((gap) => {
              const chosen = answers.sb2[gap.id] ?? '';
              const feedback = currentPracticeResult?.items.find((i) => i.itemId === gap.id);
              return (
                <div
                  key={gap.id}
                  className={`rounded-xl border bg-white p-3.5 space-y-2 ${
                    feedback
                      ? feedback.isCorrect
                        ? 'border-emerald-300'
                        : 'border-red-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`sb2-gap-${gap.id}`}
                      className="text-sm font-extrabold text-[#0B1426]"
                    >
                      Lücke {gap.numberLabel}
                    </label>
                    <select
                      id={`sb2-gap-${gap.id}`}
                      data-testid={`telc-sb2-select-${gap.id}`}
                      value={chosen}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          sb2: { ...prev.sb2, [gap.id]: e.target.value },
                        }))
                      }
                      className="min-w-52 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-1.5 text-sm font-extrabold text-[#0B1426] cursor-pointer"
                    >
                      <option value="">– Wort aus A–O wählen –</option>
                      {exam.sb2.wordBank.map((w) => {
                        const usedBy = sb2UsedMap.get(w.letter) ?? [];
                        const usedElsewhere = usedBy.some((lbl) => lbl !== gap.numberLabel);
                        return (
                          <option key={w.letter} value={w.letter}>
                            {w.letter} – {w.word}
                            {usedElsewhere ? ` (Lücke ${usedBy.join(',')})` : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {feedback && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs space-y-1">
                      <p
                        className={`font-extrabold ${
                          feedback.isCorrect ? 'text-emerald-700' : 'text-[#C81E1E]'
                        }`}
                      >
                        {feedback.isCorrect
                          ? 'Richtig (+1,5 Punkte)'
                          : `Falsch · Richtige Lösung: ${feedback.correctDisplay}`}
                      </p>
                      <p className="text-slate-700 leading-snug">{feedback.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {renderPracticeFeedbackBanner('sb2')}
        </div>
      );
    }

    // Schriftlicher Ausdruck right pane: Editor + Umlaut buttons + Word Counter + telc Criteria Checklist
    const inTargetRange =
      saWordCount >= selectedSaTopic.targetWordsMin &&
      saWordCount <= selectedSaTopic.targetWordsMax + 50;

    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-[#0B1426]">
                Ihr Prüfungsbrief ({selectedSaTopic.category})
              </p>
              <p className="text-xs text-slate-600">
                Ziel: mindestens {selectedSaTopic.targetWordsMin} Wörter (empfohlen{' '}
                {selectedSaTopic.targetWordsMin}–{selectedSaTopic.targetWordsMax} Wörter)
              </p>
            </div>
            <span
              data-testid="telc-sa-wordcount"
              className={`rounded-lg px-3 py-1 text-xs font-extrabold ${
                inTargetRange
                  ? 'bg-emerald-100 text-emerald-800'
                  : saWordCount > 0
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-slate-100 text-slate-700'
              }`}
            >
              {saWordCount} Wörter
            </span>
          </div>

          {/* Clickable German Umlaut & Special Character Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200 p-2">
            <span className="text-xs font-bold text-slate-600 px-1.5">Sonderzeichen:</span>
            {UMLAUT_CHARS.map((ch) => (
              <button
                key={ch}
                type="button"
                data-testid={`telc-umlaut-${ch}`}
                onClick={() => handleInsertUmlaut(ch)}
                className="h-8 w-8 rounded-lg border border-slate-300 bg-white text-sm font-extrabold text-[#0B1426] hover:bg-[#0B1426] hover:text-amber-300 transition cursor-pointer"
              >
                {ch}
              </button>
            ))}
          </div>

          <textarea
            ref={textareaRef}
            data-testid="telc-sa-textarea"
            rows={11}
            value={answers.sa.text}
            onChange={(e) =>
              setAnswers((prev) => ({
                ...prev,
                sa: { ...prev.sa, text: e.target.value },
              }))
            }
            placeholder="Betreff: ...&#10;&#10;Sehr geehrte Damen und Herren,&#10;&#10;schreiben Sie hier Ihren Text ..."
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#0B1426] focus:border-[#0B1426] focus:bg-white focus:outline-none"
          />

          {mode === 'practice' && selectedSaTopic.sampleSolution && (
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-600">
                Fertig geschrieben? Vergleichen Sie Ihren Brief direkt mit der Musterlösung.
              </p>
              <button
                type="button"
                data-testid="telc-sa-compare-sample-btn"
                onClick={() => setSaSampleRevealed((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-amber-300 hover:bg-slate-800 transition cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                {saSampleRevealed
                  ? 'Musterlösung ausblenden'
                  : 'Text absenden & Musterlösung vergleichen'}
              </button>
            </div>
          )}
        </div>

        {/* Practice Mode Sample Solution Comparison */}
        {mode === 'practice' && saSampleRevealed && selectedSaTopic.sampleSolution && (
          <div
            data-testid="telc-sa-sample-solution"
            className="rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-emerald-950 inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Offizielle Musterlösung – {selectedSaTopic.title}
              </p>
              <span className="rounded-md bg-emerald-200/80 px-2 py-0.5 text-[11px] font-extrabold text-emerald-950">
                {countGermanWords(selectedSaTopic.sampleSolution)} Wörter
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-900 bg-white border border-emerald-200 rounded-xl p-4">
              {selectedSaTopic.sampleSolution}
            </pre>
          </div>
        )}

        {/* Official telc Grading Criteria Checklist */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-[#C81E1E]" />
            <h4 className="text-sm font-extrabold text-[#0B1426]">
              Offizielle telc-Bewertungskriterien (Selbstkontrolle)
            </h4>
          </div>
          <div className="space-y-2">
            {exam.sa.criteriaChecklist.map((crit) => {
              const checked = Boolean(answers.sa.checkedCriteria[crit.id]);
              return (
                <label
                  key={crit.id}
                  className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/60'
                      : 'border-slate-200 bg-[#F8FAFC] hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        sa: {
                          ...prev.sa,
                          checkedCriteria: {
                            ...prev.sa.checkedCriteria,
                            [crit.id]: e.target.checked,
                          },
                        },
                      }))
                    }
                    className="mt-0.5 h-4 w-4 accent-[#0B1426]"
                  />
                  <div className="text-xs space-y-0.5">
                    <p className="font-extrabold text-[#0B1426]">{crit.label}</p>
                    <p className="text-slate-600 leading-relaxed">{crit.description}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4" data-testid="telc-simulator-runner">
      {/* Top Exam Booklet Sticky Control Bar */}
      <div className="sticky top-0 z-30 rounded-2xl border border-slate-200 bg-[#0B1426] text-white shadow-md overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-bold hover:bg-white/20 transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Übersicht</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-[#C81E1E] px-1.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase shrink-0">
                  telc {exam.level}
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-amber-300 truncate">
                  {mode === 'exam' ? 'Prüfungssimulation' : 'Übungsmodus'}
                </span>
              </div>
              <h2 className="hidden sm:block text-sm sm:text-base font-extrabold leading-tight mt-0.5 truncate">
                {exam.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {mode === 'exam' && (
              <div
                data-testid="telc-exam-timer"
                className={`inline-flex items-center gap-1.5 rounded-lg sm:rounded-xl px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-extrabold border ${
                  isTimerCritical
                    ? 'border-red-400 bg-[#C81E1E] text-white'
                    : isTimerLow
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-white/20 bg-white/10 text-amber-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden md:inline text-[11px] uppercase tracking-wide opacity-80">
                  {examPhase === 'lv_sb' ? 'LV+SB' : 'Schreiben'}
                </span>
                <span>{formatCountdownMMSS(secondsLeft)}</span>
              </div>
            )}

            {mode === 'exam' && examPhase === 'lv_sb' && (
              <button
                type="button"
                data-testid="telc-next-phase-writing-btn"
                onClick={handleTransitionToWritingPhase}
                className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-amber-300/50 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-amber-200 hover:bg-white/20 transition cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" />
                Schreiben (30 Min.)
              </button>
            )}

            <SelectionTranslateToggle
              variant="dark"
              compact
              testId="telc-selection-translate-toggle-btn"
            />

            <span className="hidden lg:inline-block rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-200">
              Beantwortet: {progress.answered} / {progress.total}
            </span>

            <button
              type="button"
              data-testid="telc-submit-exam-btn"
              onClick={() => setShowSubmitConfirm(true)}
              className="inline-flex items-center gap-1 rounded-lg sm:rounded-xl bg-amber-400 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="sm:hidden">Abgeben</span>
              <span className="hidden sm:inline">Abgeben &amp; Auswerten</span>
            </button>
          </div>
        </div>

        {/* Part Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto px-3 sm:px-4 py-2 bg-slate-900/60">
          {partTabs.map((tab) => {
            const isActive = activePart === tab.id;
            const isComplete = tab.answeredCount >= tab.totalCount;
            const isLockedInWritingPhase = mode === 'exam' && examPhase === 'writing' && tab.id !== 'sa';
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`telc-part-tab-${tab.id}`}
                disabled={isLockedInWritingPhase}
                onClick={() => {
                  if (mode === 'exam' && tab.id === 'sa' && examPhase === 'lv_sb') {
                    handleTransitionToWritingPhase();
                    return;
                  }
                  setActivePart(tab.id);
                  if (window.innerWidth < 1024) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-extrabold transition ${
                  isLockedInWritingPhase
                    ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                    : isActive
                      ? 'bg-white text-[#0B1426] cursor-pointer'
                      : 'bg-white/5 text-slate-200 hover:bg-white/15 cursor-pointer'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                    isComplete
                      ? 'bg-emerald-500/20 text-emerald-600'
                      : isActive
                        ? 'bg-slate-200 text-slate-700'
                        : 'bg-white/10 text-amber-200'
                  }`}
                >
                  {tab.id === 'sa'
                    ? `${saWordCount} W.`
                    : `${tab.answeredCount}/${tab.totalCount}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Sticky Toggle Bar ("Texte lesen" | "Aufgaben lösen") */}
        <div
          className="grid grid-cols-2 border-t border-white/10 bg-slate-950 lg:hidden"
          data-testid="telc-mobile-pane-toggle"
        >
          <button
            type="button"
            data-testid="telc-mobile-tab-texts"
            onClick={() => {
              setMobilePane('texts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex items-center justify-center gap-2 py-2.5 text-xs font-extrabold transition cursor-pointer ${
              mobilePane === 'texts'
                ? 'bg-[#C81E1E] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Texte lesen
          </button>
          <button
            type="button"
            data-testid="telc-mobile-tab-tasks"
            onClick={() => {
              setMobilePane('tasks');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex items-center justify-center gap-2 py-2.5 text-xs font-extrabold transition cursor-pointer ${
              mobilePane === 'tasks'
                ? 'bg-[#C81E1E] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {activePart === 'sa' ? <PenTool className="w-4 h-4" /> : <ListChecks className="w-4 h-4" />}
            Aufgaben lösen
          </button>
        </div>
      </div>

      {/* Inline Submit Confirmation Dialog */}
      {showSubmitConfirm && (
        <div
          className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm"
          data-testid="telc-submit-confirm-box"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm text-[#0B1426]">
              <p className="font-extrabold">Prüfung jetzt endgültig abgeben und auswerten?</p>
              <p className="text-xs text-slate-700 mt-0.5">
                Sie haben {progress.answered} von {progress.total} Aufgaben (LV + SB) bearbeitet. Nach der Abgabe erhalten Sie die offizielle telc-Punkteübersicht inklusive Lösungsbegründungen.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(false)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Weiterarbeiten
            </button>
            <button
              type="button"
              data-testid="telc-confirm-submit-btn"
              onClick={handleFinalizeExam}
              className="rounded-xl bg-[#C81E1E] px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700 cursor-pointer"
            >
              Jetzt auswerten
            </button>
          </div>
        </div>
      )}

      {/* Split-Screen Workspace: Desktop side-by-side independently scrollable; Mobile toggled */}
      <div
        className="lg:grid lg:grid-cols-12 lg:gap-5 lg:h-[calc(100vh-235px)] lg:min-h-[580px]"
        data-testid="telc-split-screen"
      >
        <section
          data-testid="telc-left-pane"
          className={`${
            mobilePane === 'texts' ? 'block' : 'hidden'
          } lg:block lg:col-span-6 lg:h-full lg:overflow-y-auto lg:pr-2 space-y-4`}
        >
          {renderLeftPane()}
        </section>

        <section
          data-testid="telc-right-pane"
          className={`${
            mobilePane === 'tasks' ? 'block' : 'hidden'
          } lg:block lg:col-span-6 lg:h-full lg:overflow-y-auto lg:pr-2 space-y-4`}
        >
          {renderRightPane()}
        </section>
      </div>
    </div>
  );
};
