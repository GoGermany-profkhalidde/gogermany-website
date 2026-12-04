import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  PenLine,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  TelcArchiveEvaluationItem,
  TelcArchiveEvaluationResult,
  TelcArchiveTopicCard,
  TelcArchiveVersion,
} from '../../types/telcArchive';
import { evaluateArchiveVersion, getArchivePartMeta } from '../../utils/telcArchiveLogic';

interface TelcArchivePracticeViewProps {
  topic: TelcArchiveTopicCard;
  initialVersionNumber?: 1 | 2 | 3;
  onBack: () => void;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TelcArchivePracticeView: React.FC<TelcArchivePracticeViewProps> = ({
  topic,
  initialVersionNumber,
  onBack,
}) => {
  const defaultVersion =
    topic.versions.find((v) => v.versionNumber === initialVersionNumber) ??
    topic.versions[0];

  const [selectedVersionNum, setSelectedVersionNum] = useState<1 | 2 | 3>(
    defaultVersion.versionNumber
  );
  const activeVersion: TelcArchiveVersion = useMemo(
    () =>
      topic.versions.find((v) => v.versionNumber === selectedVersionNum) ??
      topic.versions[0],
    [topic.versions, selectedVersionNum]
  );

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evaluation, setEvaluation] = useState<TelcArchiveEvaluationResult | null>(null);

  // Optional exam timer
  const [secondsLeft, setSecondsLeft] = useState<number>(activeVersion.estimatedMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Listening & writing local states
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(false);
  const [writingDraft, setWritingDraft] = useState<string>('');
  const [checkedChecklist, setCheckedChecklist] = useState<Record<number, boolean>>({});
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(0.95);

  const resultBannerRef = useRef<HTMLDivElement | null>(null);

  const partMeta = getArchivePartMeta(topic.part);

  // Reset state when switching version or topic
  useEffect(() => {
    setAnswers({});
    setEvaluation(null);
    setSecondsLeft(activeVersion.estimatedMinutes * 60);
    setTimerRunning(false);
    setShowTranscript(false);
    setShowModelAnswer(false);
    setWritingDraft('');
    setCheckedChecklist({});
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [topic.id, activeVersion.versionNumber, activeVersion.estimatedMinutes]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const evaluationById = useMemo(() => {
    const map = new Map<string, TelcArchiveEvaluationItem>();
    if (evaluation) {
      for (const item of evaluation.items) {
        map.set(item.id, item);
      }
    }
    return map;
  }, [evaluation]);

  const totalQuestionCount = useMemo(() => {
    const p = activeVersion.payload;
    if (p.kind === 'lesen-1') return p.texts.length;
    if (p.kind === 'lesen-2') return p.questions.length;
    if (p.kind === 'lesen-3') return p.situations.length;
    if (p.kind === 'sprachbausteine-1') return p.items.length;
    if (p.kind === 'sprachbausteine-2') return p.items.length;
    return p.listeningItems.length;
  }, [activeVersion]);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v && v.trim() !== '').length,
    [answers]
  );

  const handleSelectAnswer = (itemId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [itemId]: value }));
    if (evaluation) {
      setEvaluation(null);
    }
  };

  const handleEvaluate = () => {
    const result = evaluateArchiveVersion(activeVersion, answers);
    setEvaluation(result);
    setTimerRunning(false);
    window.setTimeout(() => {
      resultBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleResetPractice = () => {
    setAnswers({});
    setEvaluation(null);
    setSecondsLeft(activeVersion.estimatedMinutes * 60);
    setTimerRunning(false);
  };

  const handleSpeakTranscript = () => {
    if (activeVersion.payload.kind !== 'hoeren-schreiben') return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const lines = activeVersion.payload.listeningTranscript;
    if (!lines.length) return;

    setIsSpeaking(true);
    const fullText = lines.map((l) => `${l.speaker}: ${l.text}`).join(' ... ');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const writingWordCount = useMemo(() => {
    const trimmed = writingDraft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [writingDraft]);

  const renderExplanationBox = (evalItem?: TelcArchiveEvaluationItem) => {
    if (!evalItem) return null;
    return (
      <div
        data-testid={`archive-explanation-${evalItem.id}`}
        className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs space-y-1.5 ${
          evalItem.isCorrect
            ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
            : 'border-rose-300 bg-rose-50/90 text-rose-950'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
          <span className="inline-flex items-center gap-1.5">
            {evalItem.isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Richtig · صحيح</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-700 shrink-0" aria-hidden="true" />
                <span>
                  {evalItem.isUnanswered ? 'Nicht beantwortet · بدون إجابة' : 'Falsch · خطأ'}
                </span>
              </>
            )}
          </span>
          <span className="font-bold text-slate-900">
            Lösung: {evalItem.correctDisplay}
          </span>
        </div>
        <p className="leading-relaxed text-slate-800">{evalItem.explanationDe}</p>
        <p dir="rtl" className="leading-relaxed text-slate-700 font-medium text-right">
          {evalItem.explanationAr}
        </p>
      </div>
    );
  };

  const payload = activeVersion.payload;

  // Render inline gap text for Sprachbausteine 1 & 2
  const renderSprach1GapText = () => {
    if (payload.kind !== 'sprachbausteine-1') return null;
    const itemByNumber = new Map(payload.items.map((item) => [item.number, item]));
    const segments = payload.textWithGaps.split(/(\[\d{2}\])/g);

    return (
      <div className="whitespace-pre-line leading-9 text-[15px] text-slate-800">
        {segments.map((seg, idx) => {
          const match = seg.match(/^\[(\d{2})\]$/);
          if (!match) return <React.Fragment key={idx}>{seg}</React.Fragment>;

          const num = Number(match[1]);
          const item = itemByNumber.get(num);
          if (!item) return <span key={idx}>{seg}</span>;

          const selected = answers[item.id] ?? '';
          const evalItem = evaluationById.get(item.id);
          const borderClass = evalItem
            ? evalItem.isCorrect
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
              : 'border-rose-600 bg-rose-50 text-rose-950'
            : selected
            ? 'border-[#0F1B33] bg-slate-100 text-[#0F1B33]'
            : 'border-slate-300 bg-white text-slate-700';

          return (
            <span key={idx} className="mx-1 inline-flex items-center align-baseline">
              <label className="sr-only" htmlFor={`gap-select-${item.id}`}>
                Lücke {num}
              </label>
              <select
                id={`gap-select-${item.id}`}
                data-testid={`archive-gap-select-${num}`}
                value={selected}
                onChange={(e) => handleSelectAnswer(item.id, e.target.value)}
                className={`rounded-md border px-2 py-0.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-[#C81E1E] cursor-pointer ${borderClass}`}
              >
                <option value="">[{num}] wählen…</option>
                <option value="a">
                  [{num}] a) {item.options.a}
                </option>
                <option value="b">
                  [{num}] b) {item.options.b}
                </option>
                <option value="c">
                  [{num}] c) {item.options.c}
                </option>
              </select>
            </span>
          );
        })}
      </div>
    );
  };

  const renderSprach2GapText = () => {
    if (payload.kind !== 'sprachbausteine-2') return null;
    const itemByNumber = new Map(payload.items.map((item) => [item.number, item]));
    const segments = payload.textWithGaps.split(/(\[\d{2}\])/g);

    return (
      <div className="whitespace-pre-line leading-9 text-[15px] text-slate-800">
        {segments.map((seg, idx) => {
          const match = seg.match(/^\[(\d{2})\]$/);
          if (!match) return <React.Fragment key={idx}>{seg}</React.Fragment>;

          const num = Number(match[1]);
          const item = itemByNumber.get(num);
          if (!item) return <span key={idx}>{seg}</span>;

          const selected = answers[item.id] ?? '';
          const evalItem = evaluationById.get(item.id);
          const borderClass = evalItem
            ? evalItem.isCorrect
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
              : 'border-rose-600 bg-rose-50 text-rose-950'
            : selected
            ? 'border-[#0F1B33] bg-slate-100 text-[#0F1B33]'
            : 'border-slate-300 bg-white text-slate-700';

          return (
            <span key={idx} className="mx-1 inline-flex items-center align-baseline">
              <label className="sr-only" htmlFor={`gap-select-${item.id}`}>
                Lücke {num}
              </label>
              <select
                id={`gap-select-${item.id}`}
                data-testid={`archive-gap-select-${num}`}
                value={selected}
                onChange={(e) => handleSelectAnswer(item.id, e.target.value)}
                className={`rounded-md border px-2 py-0.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-[#C81E1E] cursor-pointer ${borderClass}`}
              >
                <option value="">[{num}] Wort wählen…</option>
                {payload.wordBank.map((wb) => (
                  <option key={wb.key} value={wb.key}>
                    [{num}] {wb.key.toUpperCase()} – {wb.word}
                  </option>
                ))}
              </select>
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div data-testid="telc-archive-practice-view" className="space-y-5">
      {/* TOP PRACTICE HEADER */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-testid="archive-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurück zum Prüfungsarchiv</span>
          </button>

          {/* OPTIONAL EXAM TIMER */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0F1B33] tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Timer (optional): {formatTimer(secondsLeft)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((prev) => !prev)}
                className="ml-1 rounded bg-[#0F1B33] px-2 py-0.5 text-[11px] font-extrabold text-white hover:bg-[#192B4D] cursor-pointer"
              >
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(activeVersion.estimatedMinutes * 60);
                }}
                aria-label="Timer zurücksetzen"
                className="rounded border border-slate-300 bg-white p-1 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-[#C81E1E]">
              <span>telc {topic.level}</span>
              <span aria-hidden="true">·</span>
              <span>{partMeta.labelDe}</span>
              <span aria-hidden="true">·</span>
              <span dir="rtl">{partMeta.labelAr}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600 tabular-nums">
                {answeredCount} / {totalQuestionCount} beantwortet
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F1B33]">
              {topic.titleDe}
            </h2>
            <p dir="rtl" className="text-base font-bold text-slate-600 text-right md:text-left">
              {topic.titleAr}
            </p>
          </div>

          {/* VERSION SWITCHER IF MULTIPLE VERSIONS EXIST */}
          {topic.versions.length > 1 && (
            <div
              role="group"
              aria-label="Prüfungsvariante wählen"
              className="flex flex-wrap items-center gap-1.5"
            >
              {topic.versions.map((ver) => {
                const isActive = ver.versionNumber === activeVersion.versionNumber;
                return (
                  <button
                    key={ver.versionNumber}
                    type="button"
                    data-testid={`archive-version-switch-${ver.versionNumber}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedVersionNum(ver.versionNumber)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#0F1B33] text-white'
                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {ver.versionLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* BILINGUAL INSTRUCTION */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 space-y-1.5">
          <p className="text-sm font-medium text-slate-800 leading-relaxed">
            {payload.instructionDe}
          </p>
          <p dir="rtl" className="text-sm font-medium text-slate-600 leading-relaxed text-right">
            {payload.instructionAr}
          </p>
        </div>

        {/* SIMPLE TOP PROGRESS BAR ("Frage X von Y") */}
        {totalQuestionCount > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#0F1B33] tabular-nums">
              <span>
                Frage {Math.min(totalQuestionCount, Math.max(1, answeredCount))} von{' '}
                {totalQuestionCount} ({answeredCount} beantwortet)
              </span>
              <span>
                {Math.round((answeredCount / Math.max(1, totalQuestionCount)) * 100)} %
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#FBBF24] transition-all duration-300"
                style={{
                  width: `${Math.round(
                    (answeredCount / Math.max(1, totalQuestionCount)) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* EVALUATION RESULT BANNER */}
      {evaluation && (
        <div
          ref={resultBannerRef}
          data-testid="archive-evaluation-summary"
          className={`rounded-2xl border-2 p-4 sm:p-5 shadow-xs ${
            evaluation.passed
              ? 'border-emerald-500 bg-emerald-50/70'
              : 'border-amber-500 bg-amber-50/70'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {evaluation.passed ? (
                <CheckCircle2 className="h-7 w-7 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <BookOpen className="h-7 w-7 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                  Auswertung · التقييم الفوري
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F1B33] tabular-nums">
                  {evaluation.correctCount} von {evaluation.totalCount} richtig ({evaluation.percentage}%)
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  {evaluation.passed
                    ? 'Stark gemacht! Mindestens 60 % erreicht – prüfe unten die Erklärungen für 100 % Sicherheit.'
                    : 'Guter Trainingsdurchgang! Lies unten die deutsch-arabischen Erklärungen und versuche es direkt noch einmal.'}
                </p>
                <p dir="rtl" className="text-xs sm:text-sm font-semibold text-slate-700 text-right sm:text-left">
                  {evaluation.passed
                    ? 'أداء ممتاز! حققت أكثر من 60% – راجع الشروحات أدناه لتثبيت القواعد.'
                    : 'تدريب مفيد! اقرأ الشروحات بالألمانية والعربية أسفل كل سؤال وأعد المحاولة.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetPractice}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F1B33] hover:bg-slate-50 cursor-pointer shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neu versuchen</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== LESEN TEIL 1 ==================== */}
      {payload.kind === 'lesen-1' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: 5 Short Texts + Dropdown Selection */}
          <div className="lg:col-span-7 space-y-4">
            {payload.texts.map((txt) => {
              const selected = answers[txt.id] ?? '';
              const evalItem = evaluationById.get(txt.id);
              return (
                <article
                  key={txt.id}
                  data-testid={`archive-l1-text-${txt.number}`}
                  className={`rounded-2xl border bg-white p-4 sm:p-5 shadow-xs space-y-3 ${
                    evalItem
                      ? evalItem.isCorrect
                        ? 'border-emerald-400'
                        : 'border-rose-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]">
                      Text {txt.number}
                    </span>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor={`l1-select-${txt.id}`}
                        className="text-xs font-bold text-slate-600"
                      >
                        Überschrift:
                      </label>
                      <select
                        id={`l1-select-${txt.id}`}
                        data-testid={`archive-l1-select-${txt.number}`}
                        value={selected}
                        onChange={(e) => handleSelectAnswer(txt.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-extrabold text-[#0F1B33] focus:outline-none focus:ring-2 focus:ring-[#C81E1E] cursor-pointer max-w-[230px]"
                      >
                        <option value="">Bitte wählen (a–j)…</option>
                        {payload.headlines.map((h) => (
                          <option key={h.key} value={h.key}>
                            {h.key.toUpperCase()} – {h.text}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800">
                    {txt.text}
                  </p>

                  {renderExplanationBox(evalItem)}
                </article>
              );
            })}
          </div>

          {/* Right: 10 Headlines Reference Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-sm font-extrabold text-[#0F1B33]">
                Überschriften (a–j)
              </h3>
              <span dir="rtl" className="text-xs font-bold text-slate-500">
                العناوين المقترحة
              </span>
            </div>
            <ul className="space-y-2">
              {payload.headlines.map((h) => {
                const usedCount = Object.values(answers).filter((v) => v === h.key).length;
                return (
                  <li
                    key={h.key}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs sm:text-sm ${
                      usedCount > 0
                        ? 'border-slate-300 bg-slate-100/80 text-slate-500'
                        : 'border-slate-200 bg-slate-50/50 text-slate-800'
                    }`}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0F1B33] text-xs font-extrabold text-white uppercase">
                      {h.key}
                    </span>
                    <span className={usedCount > 0 ? 'line-through decoration-slate-400' : ''}>
                      {h.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      )}

      {/* ==================== LESEN TEIL 2 ==================== */}
      {payload.kind === 'lesen-2' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Complete Reading Article */}
          <article className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <header className="border-b border-slate-100 pb-3 space-y-1">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F1B33] leading-snug">
                {payload.articleTitle}
              </h3>
              {payload.articleSubtitle && (
                <p className="text-sm font-semibold text-slate-600">
                  {payload.articleSubtitle}
                </p>
              )}
            </header>
            <div className="space-y-4 text-[15px] leading-7 text-slate-800">
              {payload.articleParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>

          {/* Right: 5 Clickable MCQ Cards */}
          <div className="lg:col-span-5 space-y-4">
            {payload.questions.map((q) => {
              const selected = answers[q.id] ?? '';
              const evalItem = evaluationById.get(q.id);
              return (
                <div
                  key={q.id}
                  data-testid={`archive-l2-question-${q.number}`}
                  className={`rounded-2xl border bg-white p-4 shadow-xs space-y-3 ${
                    evalItem
                      ? evalItem.isCorrect
                        ? 'border-emerald-400'
                        : 'border-rose-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0F1B33] leading-snug">
                    <span className="mr-1.5 text-[#C81E1E] tabular-nums">{q.number}.</span>
                    {q.question}
                  </div>
                  <div className="space-y-2">
                    {(['a', 'b', 'c'] as const).map((optKey) => {
                      const isSelected = selected === optKey;
                      const isCorrectOption = Boolean(evalItem && q.correctKey === optKey);
                      const isWrongSelected = Boolean(
                        evalItem && isSelected && !evalItem.isCorrect
                      );

                      let optClass =
                        'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-400';
                      if (isCorrectOption) {
                        optClass = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isWrongSelected) {
                        optClass = 'border-rose-500 bg-rose-50 text-rose-950';
                      } else if (isSelected) {
                        optClass = 'border-[#0F1B33] bg-[#0F1B33] text-white';
                      }

                      return (
                        <button
                          key={optKey}
                          type="button"
                          data-testid={`archive-l2-opt-${q.number}-${optKey}`}
                          aria-pressed={isSelected}
                          onClick={() => handleSelectAnswer(q.id, optKey)}
                          className={`w-full text-left flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium transition cursor-pointer ${optClass}`}
                        >
                          <span
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-extrabold uppercase mt-0.5 ${
                              isSelected && !evalItem
                                ? 'bg-white text-[#0F1B33]'
                                : 'bg-white/90 text-[#0F1B33] border border-slate-300'
                            }`}
                          >
                            {optKey}
                          </span>
                          <span className="leading-snug">{q.options[optKey]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {renderExplanationBox(evalItem)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== LESEN TEIL 3 ==================== */}
      {payload.kind === 'lesen-3' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: 10 Situations with Dropdowns */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-extrabold text-[#0F1B33]">
                Situationen (11–20)
              </h3>
              <span dir="rtl" className="text-xs font-bold text-slate-500">
                المواقف (اختر الإعلان أو X)
              </span>
            </div>
            {payload.situations.map((sit) => {
              const selected = answers[sit.id] ?? '';
              const evalItem = evaluationById.get(sit.id);
              return (
                <div
                  key={sit.id}
                  data-testid={`archive-l3-situation-${sit.number}`}
                  className={`rounded-2xl border bg-white p-4 shadow-xs space-y-2.5 ${
                    evalItem
                      ? evalItem.isCorrect
                        ? 'border-emerald-400'
                        : 'border-rose-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#C81E1E] tabular-nums">
                      Situation {sit.number}
                    </span>
                    <div className="flex items-center gap-2">
                      <label htmlFor={`l3-select-${sit.id}`} className="sr-only">
                        Anzeige für Situation {sit.number}
                      </label>
                      <select
                        id={`l3-select-${sit.id}`}
                        data-testid={`archive-l3-select-${sit.number}`}
                        value={selected}
                        onChange={(e) => handleSelectAnswer(sit.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-extrabold text-[#0F1B33] focus:outline-none focus:ring-2 focus:ring-[#C81E1E] cursor-pointer max-w-[230px]"
                      >
                        <option value="">Anzeige wählen (a–l / X)…</option>
                        {payload.ads.map((ad) => (
                          <option key={ad.key} value={ad.key}>
                            {ad.key.toUpperCase()} – {ad.title}
                          </option>
                        ))}
                        <option value="x">X – Keine Anzeige passt</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">{sit.text}</p>
                  {renderExplanationBox(evalItem)}
                </div>
              );
            })}
          </div>

          {/* Right: 12 Ads Reference */}
          <aside className="lg:col-span-6 lg:sticky lg:top-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-extrabold text-[#0F1B33]">
                Anzeigen (a–l) · X = Keine passt
              </h3>
              <span dir="rtl" className="text-xs font-bold text-slate-500">
                الإعلانات المتاحة
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:max-h-[78vh] lg:overflow-y-auto pr-1">
              {payload.ads.map((ad) => {
                const isUsed = Object.values(answers).includes(ad.key);
                return (
                  <div
                    key={ad.key}
                    className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                      isUsed
                        ? 'border-slate-300 bg-slate-100/80 text-slate-600'
                        : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F1B33] text-[11px] font-extrabold text-white uppercase">
                        {ad.key}
                      </span>
                      <h4 className="font-extrabold text-[#0F1B33] leading-snug">
                        {ad.title}
                      </h4>
                    </div>
                    <p className="leading-relaxed text-slate-700">{ad.text}</p>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* ==================== SPRACHBAUSTEINE 1 ==================== */}
      {payload.kind === 'sprachbausteine-1' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0F1B33] border-b border-slate-100 pb-2.5">
              {payload.textTitle}
            </h3>
            {renderSprach1GapText()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {payload.items.map((item) => {
              const selected = answers[item.id] ?? '';
              const evalItem = evaluationById.get(item.id);
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border bg-white p-3.5 shadow-xs space-y-2.5 ${
                    evalItem
                      ? evalItem.isCorrect
                        ? 'border-emerald-400'
                        : 'border-rose-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="text-xs font-extrabold text-[#0F1B33] tabular-nums">
                    Lücke [{item.number}]
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['a', 'b', 'c'] as const).map((optKey) => {
                      const isSelected = selected === optKey;
                      const isCorrectOpt = Boolean(evalItem && item.correctKey === optKey);
                      const isWrongSel = Boolean(evalItem && isSelected && !evalItem.isCorrect);
                      let cls = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400';
                      if (isCorrectOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      else if (isWrongSel) cls = 'border-rose-500 bg-rose-50 text-rose-950';
                      else if (isSelected) cls = 'border-[#0F1B33] bg-[#0F1B33] text-white';

                      return (
                        <button
                          key={optKey}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectAnswer(item.id, optKey)}
                          className={`rounded-lg border px-2 py-1.5 text-xs font-bold text-left transition cursor-pointer ${cls}`}
                        >
                          <span className="uppercase mr-1 opacity-80">{optKey})</span>
                          {item.options[optKey]}
                        </button>
                      );
                    })}
                  </div>
                  {renderExplanationBox(evalItem)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== SPRACHBAUSTEINE 2 ==================== */}
      {payload.kind === 'sprachbausteine-2' && (
        <div className="space-y-5">
          {/* Word Bank */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#0F1B33]">
                Wortkasten (a–o) · 15 Wörter für 10 Lücken
              </h3>
              <span dir="rtl" className="text-xs font-bold text-slate-500">
                قائمة الكلمات
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {payload.wordBank.map((wb) => {
                const isUsed = Object.values(answers).includes(wb.key);
                return (
                  <div
                    key={wb.key}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                      isUsed
                        ? 'border-slate-200 bg-slate-100 text-slate-400 line-through'
                        : 'border-slate-200 bg-slate-50 text-[#0F1B33]'
                    }`}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F1B33] text-[10px] font-extrabold text-white uppercase no-underline">
                      {wb.key}
                    </span>
                    <span className="truncate">{wb.word}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0F1B33] border-b border-slate-100 pb-2.5">
              {payload.textTitle}
            </h3>
            {renderSprach2GapText()}
          </div>

          {evaluation && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {payload.items.map((item) => {
                const evalItem = evaluationById.get(item.id);
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs"
                  >
                    <div className="text-xs font-extrabold text-[#0F1B33] tabular-nums">
                      Lücke [{item.number}]
                    </div>
                    {renderExplanationBox(evalItem)}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== HÖREN & SCHREIBEN ==================== */}
      {payload.kind === 'hoeren-schreiben' && (
        <div className="space-y-6">
          {/* PART A: HÖRVERSTEHEN */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#C81E1E]">
                  Teil A · Hörverstehen (الاستماع)
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F1B33]">
                  {payload.listeningTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{payload.listeningContextDe}</p>
                <p dir="rtl" className="text-xs text-slate-500 mt-0.5 text-right sm:text-left">
                  {payload.listeningContextAr}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={isSpeaking ? handleStopSpeech : handleSpeakTranscript}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#192B4D] cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Stopp</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hörtext abspielen</span>
                    </>
                  )}
                </button>
                <select
                  aria-label="Sprechgeschwindigkeit"
                  value={speechRate}
                  onChange={(e) => setSpeechRate(Number(e.target.value))}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-2 text-xs font-bold text-[#0F1B33] cursor-pointer"
                >
                  <option value={0.85}>0,85× langsam</option>
                  <option value={0.95}>0,95× normal</option>
                  <option value={1.08}>1,08× schnell</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {showTranscript ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Transkript ausblenden</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Transkript zeigen</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {showTranscript && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-sm text-slate-800">
                {payload.listeningTranscript.map((line, idx) => (
                  <p key={idx} className="leading-relaxed">
                    <strong className="text-[#0F1B33]">{line.speaker}:</strong> {line.text}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {payload.listeningItems.map((item) => {
                const selected = answers[item.id] ?? '';
                const evalItem = evaluationById.get(item.id);
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3.5 space-y-2.5 ${
                      evalItem
                        ? evalItem.isCorrect
                          ? 'border-emerald-400 bg-emerald-50/30'
                          : 'border-rose-400 bg-rose-50/30'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <p className="text-sm font-semibold text-slate-800">
                        <span className="mr-1.5 font-extrabold text-[#C81E1E] tabular-nums">
                          {item.number}.
                        </span>
                        {item.statement}
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        {(['richtig', 'falsch'] as const).map((choice) => {
                          const isSelected = selected === choice;
                          return (
                            <button
                              key={choice}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleSelectAnswer(item.id, choice)}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                                isSelected
                                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {choice === 'richtig' ? 'Richtig (صحيح)' : 'Falsch (خطأ)'}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {renderExplanationBox(evalItem)}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART B: SCHREIBEN */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#C81E1E]">
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Teil B · Schriftlicher Ausdruck (الكتابة)</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0F1B33]">
                {payload.writingTask.titleDe}
              </h3>
              <p dir="rtl" className="text-sm font-bold text-slate-600 text-right sm:text-left">
                {payload.writingTask.titleAr}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-slate-800">
              {payload.writingTask.situationDe}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                <div className="text-xs font-extrabold text-[#0F1B33]">
                  Leitpunkte (Deutsch)
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700">
                  {payload.writingTask.promptPointsDe.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div
                dir="rtl"
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5 text-right"
              >
                <div className="text-xs font-extrabold text-[#0F1B33]">
                  النقاط المطلوبة (بالعربية)
                </div>
                <ul className="list-disc pr-4 space-y-1 text-xs sm:text-sm text-slate-700">
                  {payload.writingTask.promptPointsAr.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label htmlFor="archive-writing-textarea" className="font-extrabold text-[#0F1B33]">
                  Dein Textentwurf:
                </label>
                <span
                  className={`font-extrabold tabular-nums ${
                    writingWordCount >= payload.writingTask.minWords
                      ? 'text-emerald-700'
                      : 'text-slate-600'
                  }`}
                >
                  {writingWordCount} / mindestens {payload.writingTask.minWords} Wörter
                </span>
              </div>
              <textarea
                id="archive-writing-textarea"
                rows={7}
                value={writingDraft}
                onChange={(e) => setWritingDraft(e.target.value)}
                placeholder="Schreibe hier deine E-Mail oder deinen Brief mit Betreff, Anrede, allen Leitpunkten und Schlussgruß…"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="text-xs font-extrabold text-[#0F1B33]">
                Selbst-Checkliste vor der Abgabe
              </div>
              <div className="space-y-1.5">
                {payload.writingTask.checklistDe.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedChecklist[idx])}
                      onChange={(e) =>
                        setCheckedChecklist((prev) => ({ ...prev, [idx]: e.target.checked }))
                      }
                      className="mt-0.5 rounded border-slate-300 text-[#C81E1E] focus:ring-[#C81E1E]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setShowModelAnswer((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F1B33] hover:bg-slate-50 cursor-pointer"
              >
                {showModelAnswer ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Musterlösung ausblenden</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Musterlösung anzeigen (نموذج إجابة)</span>
                  </>
                )}
              </button>

              {showModelAnswer && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 whitespace-pre-line text-sm leading-relaxed text-slate-800">
                  {payload.writingTask.modelAnswer}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* SINGLE PROMINENT BOTTOM ACTION BAR */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        {!evaluation ? (
          <button
            type="button"
            data-testid="archive-check-answers-btn"
            onClick={handleEvaluate}
            className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#C81E1E] px-6 py-3.5 text-base font-extrabold text-white shadow-sm transition hover:bg-[#A81818] cursor-pointer"
          >
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>Antwort prüfen</span>
          </button>
        ) : (
          <button
            type="button"
            data-testid="archive-next-task-btn"
            onClick={onBack}
            className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F1B33] px-6 py-3.5 text-base font-extrabold text-white shadow-sm transition hover:bg-[#192B4D] cursor-pointer"
          >
            <span>Nächste Aufgabe →</span>
          </button>
        )}

        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span className="tabular-nums">
            Frage {answeredCount} von {totalQuestionCount} beantwortet
          </span>
          <button
            type="button"
            onClick={handleResetPractice}
            className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurücksetzen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
