import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  ListChecks,
  Mic,
  Repeat,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  PLACEMENT_TEST_QUESTIONS,
  SENTENCE_BUILDER_DRILLS,
  VERB_TRAINER_DRILLS,
} from '../../data/learningCenter/proExpansionData';
import type {
  BilingualDisplayMode,
  LearningCenterLevel,
} from '../../types/learningCenter';
import {
  checkSentenceOrder,
  evaluatePlacementTest,
  type PlacementResult,
} from '../../utils/learningProEngine';
import { PronunciationTrainerWorkspace } from '../pronunciation/PronunciationTrainerWorkspace';
import { speakGermanText } from './LearningCenterSpeech';

type ToolTab = 'placement' | 'sentence' | 'verbs' | 'pronunciation';

interface InteractiveAcademyToolsViewProps {
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  userId?: string | null;
  onApplyLevel: (level: LearningCenterLevel) => void;
  onOpenExamCenter?: (level: LearningCenterLevel) => void;
}

export function InteractiveAcademyToolsView({
  level,
  displayMode,
  userId = null,
  onApplyLevel,
  onOpenExamCenter,
}: InteractiveAcademyToolsViewProps) {
  const [activeTool, setActiveTool] = useState<ToolTab>('placement');

  // --- 1. Placement Test State ---
  const [placementIdx, setPlacementIdx] = useState(0);
  const [placementAnswers, setPlacementAnswers] = useState<Record<string, string>>({});
  const [placementResult, setPlacementResult] = useState<PlacementResult | null>(null);

  // --- 2. Sentence Builder State ---
  const [sentenceLevelFilter, setSentenceLevelFilter] = useState<LearningCenterLevel | 'ALLE'>('ALLE');
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [selectedTokenIndices, setSelectedTokenIndices] = useState<number[]>([]);
  const [sentenceChecked, setSentenceChecked] = useState(false);
  const [sentenceSolvedIds, setSentenceSolvedIds] = useState<string[]>([]);

  // --- 3. Verb & Preposition Trainer State ---
  const [verbIdx, setVerbIdx] = useState(0);
  const [verbChoice, setVerbChoice] = useState<string | null>(null);
  const [verbStats, setVerbStats] = useState({ correct: 0, total: 0, streak: 0 });

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  // Placement helpers
  const currentPlacementQ = PLACEMENT_TEST_QUESTIONS[placementIdx];
  const answeredCount = Object.keys(placementAnswers).length;

  const handleSelectPlacementOption = (option: string) => {
    if (!currentPlacementQ) return;
    setPlacementAnswers((prev) => ({ ...prev, [currentPlacementQ.id]: option }));
  };

  const handleFinishPlacement = () => {
    const res = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, placementAnswers);
    setPlacementResult(res);
  };

  const handleResetPlacement = () => {
    setPlacementAnswers({});
    setPlacementIdx(0);
    setPlacementResult(null);
  };

  // Sentence builder helpers
  const filteredSentences = useMemo(() => {
    if (sentenceLevelFilter === 'ALLE') return SENTENCE_BUILDER_DRILLS;
    const list = SENTENCE_BUILDER_DRILLS.filter((d) => d.level === sentenceLevelFilter);
    return list.length > 0 ? list : SENTENCE_BUILDER_DRILLS;
  }, [sentenceLevelFilter]);

  const currentSentence = filteredSentences[sentenceIdx % filteredSentences.length];

  // Deterministic scramble so word bank is always shuffled and never already in order
  const scrambledTokens = useMemo(() => {
    if (!currentSentence) return [] as string[];
    const items = [...currentSentence.tokens];
    let seed = 0;
    for (let i = 0; i < currentSentence.id.length; i++) {
      seed = (seed * 31 + currentSentence.id.charCodeAt(i)) % 9973;
    }
    for (let i = items.length - 1; i > 0; i--) {
      seed = (seed * 48271) % 2147483647;
      const j = seed % (i + 1);
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    // Guarantee scrambled order differs from target order when length > 1
    if (items.length > 1 && items.every((t, idx) => t === currentSentence.tokens[idx])) {
      const first = items.shift();
      if (first !== undefined) items.push(first);
    }
    return items;
  }, [currentSentence]);

  const assembledTokens = useMemo(
    () => selectedTokenIndices.map((idx) => scrambledTokens[idx]).filter(Boolean),
    [scrambledTokens, selectedTokenIndices]
  );

  const sentenceCheck = useMemo(() => {
    if (!currentSentence || !sentenceChecked) return null;
    return checkSentenceOrder(assembledTokens, currentSentence.tokens);
  }, [currentSentence, sentenceChecked, assembledTokens]);

  const handlePickToken = (tokenIdx: number) => {
    if (selectedTokenIndices.includes(tokenIdx)) return;
    setSelectedTokenIndices((prev) => [...prev, tokenIdx]);
    setSentenceChecked(false);
  };

  const handleRemoveToken = (posInSelected: number) => {
    setSelectedTokenIndices((prev) => prev.filter((_, idx) => idx !== posInSelected));
    setSentenceChecked(false);
  };

  const handleCheckSentence = () => {
    if (!currentSentence) return;
    setSentenceChecked(true);
    const result = checkSentenceOrder(assembledTokens, currentSentence.tokens);
    if (result.isExactMatch && !sentenceSolvedIds.includes(currentSentence.id)) {
      setSentenceSolvedIds((prev) => [...prev, currentSentence.id]);
    }
  };

  const handleJumpSentence = (nextIndex: number) => {
    setSentenceIdx(nextIndex);
    setSelectedTokenIndices([]);
    setSentenceChecked(false);
  };

  // Verb trainer helpers
  const currentVerb = VERB_TRAINER_DRILLS[verbIdx % VERB_TRAINER_DRILLS.length];

  const handleSelectVerbOption = (opt: string) => {
    if (verbChoice !== null || !currentVerb) return;
    setVerbChoice(opt);
    const isRight = opt === currentVerb.correctAnswer;
    setVerbStats((prev) => ({
      correct: prev.correct + (isRight ? 1 : 0),
      total: prev.total + 1,
      streak: isRight ? prev.streak + 1 : 0,
    }));
  };

  const handleNextVerb = () => {
    setVerbChoice(null);
    setVerbIdx((i) => (i + 1) % VERB_TRAINER_DRILLS.length);
  };

  return (
    <div className="space-y-6" data-testid="academy-tools-view">
      {/* Unified Header & Tool Switcher */}
      <section className="rounded-2xl border border-slate-200 bg-[#0B1426] text-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              GoGermany Profi-Akademie · Interaktives Trainingslabor
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Einstufungstest A1–C2 · Satzbau- &amp; Verb-Trainer
            </h2>
            {showAr && (
              <p dir="rtl" lang="ar" className="text-sm text-slate-300">
                اختبار تحديد المستوى الدقيق من A1 إلى C2، وتدريب تركيب الجمل الألمانية والأفعال مع حروف الجر
              </p>
            )}
          </div>

          {onOpenExamCenter && (
            <button
              type="button"
              onClick={() => onOpenExamCenter(level)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Zum Prüfungszentrum ({level})</span>
            </button>
          )}
        </div>

        {/* 3 Single-line Tool Tabs */}
        <div
          role="tablist"
          aria-label="Akademie-Werkzeuge"
          className="flex flex-wrap gap-2 pt-2 border-t border-white/10"
        >
          {(
            [
              {
                id: 'placement',
                label: '1. Einstufungstest A1–C2 (18 Fragen)',
                icon: Compass,
              },
              {
                id: 'sentence',
                label: `2. Satzbau-Trainer (${SENTENCE_BUILDER_DRILLS.length} Übungen)`,
                icon: Layers,
              },
              {
                id: 'verbs',
                label: `3. Verb- & Präpositions-Trainer (${VERB_TRAINER_DRILLS.length})`,
                icon: Repeat,
              },
              {
                id: 'pronunciation',
                label: '4. Aussprache- & Sprechspiel (45 Sätze)',
                icon: Mic,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTool === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`academy-tab-${tab.id}`}
                onClick={() => setActiveTool(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0B1426]'
                    : 'bg-white/10 text-slate-100 hover:bg-white/15'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TOOL 1: PLACEMENT TEST A1–C2 ==================== */}
      {activeTool === 'placement' && (
        <section
          data-testid="placement-test-panel"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6"
        >
          {placementResult ? (
            <div className="space-y-6" data-testid="placement-result-card">
              <div className="rounded-2xl bg-[#0B1426] text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                    Dein diagnostisches Ergebnis · GoGermany Einstufungstest
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    Empfohlenes Lernniveau:{' '}
                    <span className="text-[#FBBF24]">{placementResult.recommendedLevel}</span>
                  </h3>
                  <p className="text-sm text-slate-300 tabular-nums">
                    {placementResult.totalCorrect} von {placementResult.totalQuestions} Fragen richtig ({placementResult.overallPercentage}%)
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    data-testid="placement-apply-level-btn"
                    onClick={() => onApplyLevel(placementResult.recommendedLevel)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-red-700 transition cursor-pointer"
                  >
                    <Award className="h-4 w-4" />
                    <span>Jetzt auf Niveau {placementResult.recommendedLevel} lernen</span>
                  </button>
                  {onOpenExamCenter && (
                    <button
                      type="button"
                      onClick={() => onOpenExamCenter(placementResult.recommendedLevel)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer"
                    >
                      <GraduationCap className="h-4 w-4" />
                      <span>Passende Prüfung {placementResult.recommendedLevel} starten</span>
                    </button>
                  )}
                </div>
              </div>

              {/* DE + AR Recommendation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Empfehlung von Prof. Khalid (Deutsch)
                  </p>
                  <p className="text-sm text-slate-900 leading-relaxed">{placementResult.summaryDe}</p>
                  <p className="text-xs font-semibold text-[#0B1426] pt-1">
                    Passendes Zertifikat: {placementResult.recommendedExamDe}
                  </p>
                </div>
                <div
                  dir="rtl"
                  lang="ar"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-right"
                >
                  <p className="text-xs font-bold text-slate-500">
                    توصية الأستاذ خالد (بالعربية)
                  </p>
                  <p className="text-sm text-slate-900 leading-relaxed">{placementResult.summaryAr}</p>
                  {placementResult.weakSkills.length > 0 && (
                    <p className="text-xs font-semibold text-[#C81E1E] pt-1">
                      نقاط للتركيز عليها: {placementResult.weakSkills.join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              {/* Per-level CEFR Breakdown */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  Auswertung nach GER-Stufen (A1–C2)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {placementResult.levelBreakdown.map((stat) => (
                    <div
                      key={stat.level}
                      className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#0B1426]">{stat.level}</span>
                        <span className="text-xs font-bold tabular-nums text-slate-600">
                          {stat.correct}/{stat.total}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            stat.percentage >= 67
                              ? 'bg-emerald-600'
                              : stat.percentage >= 34
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${stat.percentage}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-semibold tabular-nums text-slate-500">
                        {stat.percentage}% sicher
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResetPlacement}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Einstufungstest neu starten</span>
                </button>
              </div>
            </div>
          ) : (
            currentPlacementQ && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold text-[#C81E1E] tabular-nums">
                      Frage {placementIdx + 1} von {PLACEMENT_TEST_QUESTIONS.length} · Kalibriertes Niveau {currentPlacementQ.level} · {currentPlacementQ.skill}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      Beantwortet: {answeredCount}/{PLACEMENT_TEST_QUESTIONS.length}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      data-testid="placement-finish-btn"
                      onClick={handleFinishPlacement}
                      disabled={answeredCount === 0}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                    >
                      <ListChecks className="h-3.5 w-3.5 text-[#FBBF24]" />
                      <span>Test jetzt auswerten ({answeredCount}/{PLACEMENT_TEST_QUESTIONS.length})</span>
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#C81E1E] transition-all"
                    style={{
                      width: `${Math.round(((placementIdx + 1) / PLACEMENT_TEST_QUESTIONS.length) * 100)}%`,
                    }}
                  />
                </div>

                {/* Question Prompt */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
                  <p className="text-base sm:text-lg font-bold text-[#0B1426] leading-snug">
                    {currentPlacementQ.promptDe}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakGermanText(currentPlacementQ.promptDe.replace(/___/g, ''))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1426] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Satz vorlesen</span>
                  </button>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentPlacementQ.options.map((opt) => {
                    const selected = placementAnswers[currentPlacementQ.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        data-testid={`placement-option-${opt}`}
                        onClick={() => handleSelectPlacementOption(opt)}
                        className={`rounded-xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition cursor-pointer ${
                          selected
                            ? 'border-[#0B1426] bg-[#0B1426] text-white'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Next Navigation + Quick Jump Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={placementIdx === 0}
                    onClick={() => setPlacementIdx((i) => Math.max(0, i - 1))}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
                  >
                    Zurück
                  </button>

                  <div className="flex flex-wrap justify-center gap-1">
                    {PLACEMENT_TEST_QUESTIONS.map((q, idx) => {
                      const answered = Boolean(placementAnswers[q.id]);
                      const isCurrent = idx === placementIdx;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setPlacementIdx(idx)}
                          aria-label={`Frage ${idx + 1}`}
                          className={`h-7 w-7 rounded-md text-[11px] font-bold tabular-nums transition cursor-pointer ${
                            isCurrent
                              ? 'bg-[#C81E1E] text-white'
                              : answered
                                ? 'bg-[#0B1426] text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  {placementIdx < PLACEMENT_TEST_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      data-testid="placement-next-btn"
                      onClick={() =>
                        setPlacementIdx((i) => Math.min(PLACEMENT_TEST_QUESTIONS.length - 1, i + 1))
                      }
                      className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      Weiter
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishPlacement}
                      className="rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                    >
                      Ergebnis anzeigen
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </section>
      )}

      {/* ==================== TOOL 2: SENTENCE BUILDER TRAINER ==================== */}
      {activeTool === 'sentence' && currentSentence && (
        <section
          data-testid="sentence-builder-panel"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-bold text-[#C81E1E] tabular-nums">
                Übung {(sentenceIdx % filteredSentences.length) + 1} von {filteredSentences.length} · Niveau {currentSentence.level} · {currentSentence.grammarFocusDe}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                Gelöst: {sentenceSolvedIds.length}/{SENTENCE_BUILDER_DRILLS.length} Sätze
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALLE', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setSentenceLevelFilter(lvl);
                    handleJumpSentence(0);
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                    sentenceLevelFilter === lvl
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Meaning prompt (AR + Context) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Bilde den korrekten deutschen Satz · Hinweis: {currentSentence.hintDe}
              </p>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-base font-bold text-[#0B1426]">
                  {currentSentence.translationAr}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakGermanText(currentSentence.tokens.join(' '))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0B1426] cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Ziel-Satz anhören</span>
            </button>
          </div>

          {/* Assembly Drop Zone */}
          <div
            data-testid="sentence-assembly-zone"
            className="min-h-20 rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 flex flex-wrap items-center gap-2"
          >
            {assembledTokens.length === 0 ? (
              <span className="text-xs text-slate-400">
                Klicke unten auf die Wörter in der richtigen deutschen Reihenfolge…
              </span>
            ) : (
              assembledTokens.map((tok, pos) => {
                const isMismatch =
                  sentenceCheck && !sentenceCheck.isExactMatch && sentenceCheck.firstMismatchIndex === pos;
                return (
                  <button
                    key={`${tok}-${pos}`}
                    type="button"
                    onClick={() => handleRemoveToken(pos)}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-bold transition cursor-pointer ${
                      sentenceCheck?.isExactMatch
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : isMismatch
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-[#0B1426] bg-[#0B1426] text-white hover:bg-slate-800'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })
            )}
          </div>

          {/* Word Bank */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-500">Wortbausteine (zum Einfügen antippen):</p>
            <div className="flex flex-wrap gap-2">
              {scrambledTokens.map((tok, idx) => {
                const used = selectedTokenIndices.includes(idx);
                return (
                  <button
                    key={`${tok}-${idx}`}
                    type="button"
                    disabled={used}
                    data-testid={`sentence-token-${idx}`}
                    onClick={() => handlePickToken(idx)}
                    className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition ${
                      used
                        ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-[#0B1426] hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {sentenceCheck && (
            <div
              data-testid="sentence-feedback-box"
              className={`rounded-xl border p-4 space-y-2 ${
                sentenceCheck.isExactMatch
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {sentenceCheck.isExactMatch ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    <span>Perfekt! Der deutsche Satzbau ist 100 % korrekt.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-rose-700" />
                    <span>
                      Fast! Prüfe Position {(sentenceCheck.firstMismatchIndex ?? 0) + 1} · Richtige Lösung:{' '}
                      <strong>{currentSentence.tokens.join(' ')}</strong>
                    </span>
                  </>
                )}
              </div>
              {showDe && <p className="text-xs leading-relaxed">{currentSentence.explanationDe}</p>}
              {showAr && (
                <p dir="rtl" lang="ar" className="text-xs leading-relaxed">
                  {currentSentence.explanationAr}
                </p>
              )}
            </div>
          )}

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="sentence-check-btn"
                disabled={assembledTokens.length === 0}
                onClick={handleCheckSentence}
                className="rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700 disabled:opacity-40 cursor-pointer"
              >
                Satzbau prüfen
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTokenIndices([]);
                  setSentenceChecked(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Zurücksetzen
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleJumpSentence(
                    (sentenceIdx - 1 + filteredSentences.length) % filteredSentences.length
                  )
                }
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Vorheriger Satz
              </button>
              <button
                type="button"
                onClick={() => handleJumpSentence((sentenceIdx + 1) % filteredSentences.length)}
                className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                Nächster Satz
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TOOL 3: VERB & PREPOSITION TRAINER ==================== */}
      {activeTool === 'verbs' && currentVerb && (
        <section
          data-testid="verb-trainer-panel"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-bold text-[#C81E1E] tabular-nums">
                Übung {(verbIdx % VERB_TRAINER_DRILLS.length) + 1} von {VERB_TRAINER_DRILLS.length} · Niveau {currentVerb.level} · {currentVerb.tenseLabelDe} · Pronomen: {currentVerb.pronoun}
              </p>
              <h3 className="text-lg font-extrabold text-[#0B1426] mt-0.5">
                {currentVerb.infinitive}{' '}
                {showAr && (
                  <span dir="rtl" lang="ar" className="text-sm font-semibold text-slate-500">
                    ({currentVerb.meaningAr})
                  </span>
                )}
              </h3>
              {currentVerb.prepositionNote && (
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  Struktur: {currentVerb.prepositionNote}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs font-bold tabular-nums text-slate-700">
              <span>
                Richtig: <strong className="text-emerald-700">{verbStats.correct}/{verbStats.total}</strong>
              </span>
              <span>
                Serie: <strong className="text-[#C81E1E]">{verbStats.streak}</strong>
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-base sm:text-lg font-bold text-[#0B1426]">
              {currentVerb.promptSentence}
            </p>
            <button
              type="button"
              onClick={() =>
                speakGermanText(
                  currentVerb.promptSentence.replace('___', currentVerb.correctAnswer)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0B1426] cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Anhören</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentVerb.options.map((opt) => {
              const isChosen = verbChoice === opt;
              const isRight = opt === currentVerb.correctAnswer;
              let btnStyle =
                'border-slate-200 bg-white text-slate-900 hover:border-[#0B1426] hover:bg-slate-50';
              if (verbChoice !== null) {
                if (isRight) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                } else if (isChosen && !isRight) {
                  btnStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                } else {
                  btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={verbChoice !== null}
                  onClick={() => handleSelectVerbOption(opt)}
                  className={`rounded-xl border-2 px-4 py-3.5 text-left text-sm font-bold transition cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {verbChoice !== null && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
              <p className="text-sm font-bold text-[#0B1426]">
                {verbChoice === currentVerb.correctAnswer
                  ? 'Richtig!'
                  : `Richtige Lösung: ${currentVerb.correctAnswer}`}
              </p>
              {showDe && <p className="text-xs text-slate-700">{currentVerb.explanationDe}</p>}
              {showAr && (
                <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                  {currentVerb.explanationAr}
                </p>
              )}
            </div>
          )}

          <div className="flex justify-end pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleNextVerb}
              className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Nächste Verb-Übung
            </button>
          </div>
        </section>
      )}

      {/* ==================== TOOL 4: AUSSPRACHE- & SPRECHSPIEL ==================== */}
      {activeTool === 'pronunciation' && (
        <PronunciationTrainerWorkspace userId={userId} compact />
      )}
    </div>
  );
}
