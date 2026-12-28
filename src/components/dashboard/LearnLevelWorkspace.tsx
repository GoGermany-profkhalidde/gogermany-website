import {
  ArrowLeft,
  ArrowRight,
  BookA,
  BookMarked,
  Clock,
  Gamepad2,
  ListChecks,
  Lock,
  MessageSquareQuote,
  PenLine,
  Play,
  Puzzle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Exercise } from '../../types/exam';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import { isEntryHubLevel, type EntryHubLevel } from '../../utils/levelHubCatalog';
import { ALL_LIVE_CEFR_LEVELS } from '../../utils/liveAiPromptLogic';
import {
  buildExpandedHangmanPool,
  buildLearnLevelGrammarCards,
  buildLearnLevelIdioms,
  buildLearnLevelMixedPracticeCards,
  buildLearnLevelVocabCards,
  type SkillExerciseCard,
} from '../../utils/skillSubpageLogic';
import { serializePublicRoutePath } from '../../utils/publicRouteLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { LiveAiGrammarTrainer } from '../liveAi/LiveAiGrammarTrainer';

export type LearnCategoryId = 'grammatik' | 'wortschatz' | 'redewendungen' | 'uebungen';

interface LearnLevelWorkspaceProps {
  level: LiveCefrLevel;
  initialCategory?: LearnCategoryId | null;
  exercises: Exercise[];
  hasFullAccess: boolean;
  grammarVocabLocked: boolean;
  onChangeLevel: (level: LiveCefrLevel) => void;
  onBackToLevels: () => void;
  onBackHome: () => void;
  onStartCard: (card: SkillExerciseCard) => void;
  onUnlockRequest: (card: SkillExerciseCard) => void;
  onUnlockArea?: (areaLabel?: string) => void;
  onOpenHangman: () => void;
  onOpenFullGrammar: () => void;
  onOpenFullVocab: () => void;
  onOpenQuickTest: () => void;
}

const LEVELS: readonly LiveCefrLevel[] = ALL_LIVE_CEFR_LEVELS;

function speakGerman(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'de-DE';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export function LearnLevelWorkspace({
  level,
  initialCategory = null,
  exercises,
  hasFullAccess,
  grammarVocabLocked,
  onChangeLevel,
  onBackToLevels,
  onBackHome,
  onStartCard,
  onUnlockRequest,
  onUnlockArea,
  onOpenHangman,
  onOpenFullGrammar,
  onOpenFullVocab,
  onOpenQuickTest,
}: LearnLevelWorkspaceProps) {
  const [activeCategory, setActiveCategory] = useState<LearnCategoryId | null>(
    initialCategory
  );

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory, level]);
  const legacyLevel: EntryHubLevel = isEntryHubLevel(level) ? level : 'B2';

  const grammarCards = useMemo(
    () => buildLearnLevelGrammarCards(exercises, legacyLevel),
    [exercises, legacyLevel]
  );
  const mixedCards = useMemo(
    () => buildLearnLevelMixedPracticeCards(exercises, legacyLevel),
    [exercises, legacyLevel]
  );
  const idiomCards = useMemo(() => buildLearnLevelIdioms(legacyLevel), [legacyLevel]);
  const vocabCards = useMemo(() => buildLearnLevelVocabCards(legacyLevel), [legacyLevel]);
  const hangmanTotalWords = useMemo(
    () => buildExpandedHangmanPool(legacyLevel).totalWordsAllLevels,
    [legacyLevel]
  );

  const renderExerciseGrid = (cards: SkillExerciseCard[]) => (
    <div
      data-testid="learn-cards-grid"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {cards.map((card, index) => {
        const isPreviewItem = index === 0;
        const isUnlocked = isPreviewItem || hasFullAccess;
        return (
          <article
            key={card.id}
            data-testid={`learn-exercise-card-${index}`}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] hover:shadow-[0_8px_24px_rgba(15,27,51,0.08)] transition-all space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                <span>
                  Niveau {level} · {card.partLabelDe}
                </span>
                {!hasFullAccess && isPreviewItem ? (
                  <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Gratis testen</span>
                  </span>
                ) : !isUnlocked ? (
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#B45309]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Gesperrt</span>
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug line-clamp-2">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                {card.subtitle}
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>ca. {card.durationMinutes} Min.</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <ListChecks className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{card.questionCount} Aufgaben</span>
                </span>
              </div>

              {isUnlocked ? (
                <button
                  type="button"
                  data-testid={`learn-card-start-${index}`}
                  onClick={() => onStartCard(card)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Übung starten</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid={`learn-card-lock-${index}`}
                  onClick={() => onUnlockRequest(card)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 hover:bg-slate-100 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#162647] transition-colors cursor-pointer"
                >
                  <Lock className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>Vollzugang freischalten</span>
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section
      data-testid={`learn-level-workspace-${level}`}
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* TOP NAVIGATION & LEVEL SWITCHER BAR */}
      <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-4 sm:px-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-500">
            {activeCategory ? (
              <button
                type="button"
                data-testid="learn-back-menu-btn"
                onClick={() => setActiveCategory(null)}
                className="inline-flex items-center gap-1.5 text-[#162647] hover:text-[#C81E1E] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Zurück zu Deutsch lernen ({level})</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  data-testid="learn-back-levels-btn"
                  onClick={onBackToLevels}
                  className="inline-flex items-center gap-1.5 hover:text-[#162647] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Niveau ändern</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="hover:text-[#162647] transition-colors cursor-pointer"
                >
                  Startseite
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DirectShareLinkButton
              path={serializePublicRoutePath({ kind: 'learn-workspace', level })}
              shareTitle={`GoGermany · Deutsch lernen (${level})`}
              variant="light"
              size="sm"
              showShareButton
              testId={`learn-workspace-copy-link-${level}`}
            />

            <div
              role="tablist"
              aria-label="Niveau wechseln"
              className="inline-flex items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 border border-slate-200/70"
            >
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={level === lvl}
                  data-testid={`learn-switch-level-${lvl}`}
                  onClick={() => onChangeLevel(lvl)}
                  className={`h-8 min-w-[44px] px-2.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-[#C81E1E] text-white shadow-xs'
                      : 'text-[#162647] hover:bg-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <h1
            data-testid="learn-workspace-heading"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#162647]"
          >
            {activeCategory === 'grammatik'
              ? `Grammatik – Niveau ${level}`
              : activeCategory === 'wortschatz'
                ? `Wortschatz & Hangman – Niveau ${level}`
                : activeCategory === 'redewendungen'
                  ? `Redewendungen – Niveau ${level}`
                  : activeCategory === 'uebungen'
                    ? `Übungen – Niveau ${level}`
                    : `Deutsch lernen – Niveau ${level}`}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Alle Inhalte hier sind gezielt für dein gewähltes Niveau {level} gefiltert.
          </p>
        </div>
      </div>

      {/* MAIN MENU: EXACTLY 4 LARGE CARDS FOR THE CHOSEN LEVEL */}
      {activeCategory === null && (
        <div
          data-testid="learn-4-cards-grid"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
        >
          {/* 1) Grammatik */}
          <button
            type="button"
            data-testid="learn-card-grammatik"
            onClick={() => setActiveCategory('grammatik')}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_16px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#162647]/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162647]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#162647]" />
            <div className="flex items-start justify-between gap-3 pt-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#162647] border border-blue-200/70">
                <Puzzle className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C81E1E]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hasFullAccess ? 'Live KI-Generator' : 'Nr. 1 Gratis testen'}</span>
              </span>
            </div>
            <div className="mt-4 space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Grammatik-Trainer ({level})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Unbegrenzte, brandneue Grammatikübungen für {level} mit direkter Korrektur &amp; deutsch-arabischer Erklärung.
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-500">
                تمارين قواعد حية متجددة لمستوى {level} مع الشرح بالألمانية والعربية
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
              <span>Live KI-Grammatik starten</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          {/* 2) Wortschatz (inkl. Hangman-Spiel) */}
          <button
            type="button"
            data-testid="learn-card-wortschatz"
            onClick={() => setActiveCategory('wortschatz')}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_16px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#D97706]/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#D97706]" />
            <div className="flex items-start justify-between gap-3 pt-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFBEB] text-[#B45309] border border-amber-200/80">
                <BookA className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-xs font-extrabold text-[#B45309] tabular-nums">
                inkl. Hangman ({Math.max(140, hangmanTotalWords)} Wörter)
              </span>
            </div>
            <div className="mt-4 space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Wortschatz ({level})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Wichtige Vokabeln für {level} mit Aussprache, Bedeutung und unserem Hangman-Spiel.
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-500">
                المفردات الأساسية لمستوى {level} + لعبة Hangman
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#B45309] group-hover:text-[#162647]">
              <span>Wortschatz &amp; Hangman öffnen</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          {/* 3) Redewendungen */}
          <button
            type="button"
            data-testid="learn-card-redewendungen"
            onClick={() => setActiveCategory('redewendungen')}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_16px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-emerald-600/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-emerald-600" />
            <div className="flex items-start justify-between gap-3 pt-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-emerald-700 border border-emerald-200/80">
                <MessageSquareQuote className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 tabular-nums">
                {!hasFullAccess && <Lock className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />}
                <span>{hasFullAccess ? `${idiomCards.length} Ausdrücke` : 'Nr. 1 Gratis · Rest 🔒'}</span>
              </span>
            </div>
            <div className="mt-4 space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Redewendungen ({level})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Authentische deutsche Ausdrücke, Redemittel &amp; Alltagsbeispiele mit Übersetzung.
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-500">
                التعابير اليومية والجمل الجاهزة لمستوى {level}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-emerald-700 group-hover:text-[#162647]">
              <span>Redewendungen ansehen</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>

          {/* 4) Übungen */}
          <button
            type="button"
            data-testid="learn-card-uebungen"
            onClick={() => setActiveCategory('uebungen')}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_16px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#C81E1E]/45 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#C81E1E]" />
            <div className="flex items-start justify-between gap-3 pt-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#C81E1E] border border-rose-200/80">
                <PenLine className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-xs font-extrabold text-[#C81E1E] tabular-nums">
                {mixedCards.length} Übungen
              </span>
            </div>
            <div className="mt-4 space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Übungen ({level})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Abwechslungsreiche Trainingsaufgaben (Lückentexte, Lesen, Hören &amp; Tagesfrage) für {level}.
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-500">
                تمارين تفاعلية متنوعة مع التصحيح الفوري لمستوى {level}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#C81E1E] group-hover:text-[#162647]">
              <span>Übungen starten</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </button>
        </div>
      )}

      {/* SUBVIEW 1: GRAMMATIK (100% LIVE KI-GENERATOR + OPTIONAL ARCHIVE) */}
      {activeCategory === 'grammatik' && (
        <div className="space-y-6">
          <LiveAiGrammarTrainer
            level={level}
            hasFullAccess={hasFullAccess}
            onRequestUnlock={onUnlockArea}
          />

          <details className="rounded-2xl border border-slate-200/85 bg-white px-5 py-4">
            <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-extrabold text-[#162647]">
              <span>Klassisches Grammatik-Archiv &amp; Arbeitsblätter (Offline-Fallback)</span>
              <span className="text-xs font-semibold text-slate-500">
                {grammarCards.length} gespeicherte Einheiten anzeigen
              </span>
            </summary>
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Zusätzliche gespeicherte Grammatik-Arbeitsblätter im Studio:
                </p>
                <button
                  type="button"
                  data-testid="learn-open-full-grammar-btn"
                  onClick={onOpenFullGrammar}
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/40 px-3.5 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
                >
                  <BookMarked className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>Alle {legacyLevel} Grammatik-Arbeitsblätter</span>
                  {grammarVocabLocked && <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                </button>
              </div>
              {renderExerciseGrid(grammarCards)}
            </div>
          </details>
        </div>
      )}

      {/* SUBVIEW 2: WORTSCHATZ (INKL. HANGMAN-SPIEL) */}
      {activeCategory === 'wortschatz' && (
        <div className="space-y-5">
          {/* HANGMAN FEATURE CARD */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-[0_3px_14px_rgba(5,150,105,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] text-emerald-700 border border-emerald-200">
                <Gamepad2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h2 className="font-display text-lg font-extrabold text-[#162647]">
                  Hangman-Spiel – Niveau {level} (Kostenlos spielbar)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Trainiere spielerisch über {Math.max(140, hangmanTotalWords)} deutsche Wörter (A1–B2) mit deutschen Hinweisen &amp; arabischer Hilfe.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="learn-launch-hangman-btn"
                onClick={onOpenHangman}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Hangman starten</span>
              </button>
              <button
                type="button"
                onClick={onOpenFullVocab}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] cursor-pointer"
              >
                <span>Kompletter Wortschatz</span>
                {grammarVocabLocked && <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* LEVEL-FILTERED VOCABULARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {vocabCards.map((item, idx) => {
              const unlocked = hasFullAccess || idx === 0;
              if (!unlocked) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`learn-vocab-locked-${idx}`}
                    onClick={() => onUnlockArea?.(`Wortschatz ${level}`)}
                    className="rounded-2xl border border-slate-200/85 bg-slate-50/80 p-4 text-left hover:border-amber-300 transition-colors cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#B45309]">
                      <span>Wortschatz-Einheit #{idx + 1}</span>
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-slate-600">
                      Anmelden oder freischalten, um alle {vocabCards.length} Vokabeln ({level}) zu öffnen.
                    </p>
                  </button>
                );
              }
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_2px_10px_rgba(15,27,51,0.03)] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#162647]">
                        {item.wordDe}
                      </h3>
                      <p dir="rtl" className="text-xs font-bold text-[#B45309]">
                        {item.meaningAr}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakGerman(item.wordDe)}
                      aria-label={`${item.wordDe} anhören`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#162647] hover:bg-[#162647] hover:text-white transition-colors cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.meaningDe}</p>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBVIEW 3: REDEWENDUNGEN */}
      {activeCategory === 'redewendungen' && (
        <div
          data-testid="learn-redewendungen-list"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {idiomCards.map((item, idx) => {
            const unlocked = hasFullAccess || idx === 0;
            if (!unlocked) {
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`learn-idiom-locked-${idx}`}
                  onClick={() => onUnlockArea?.(`Redewendungen ${level}`)}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 text-left hover:border-amber-300 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#B45309]">
                    <span>Ausdruck #{idx + 1} · Niveau {level}</span>
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-bold text-[#162647]">
                    Vollzugang freischalten
                  </p>
                  <p className="text-xs text-slate-600">
                    Melde dich an oder registriere dich, um alle {idiomCards.length} Redewendungen &amp; Beispiele für {level} zu öffnen.
                  </p>
                </button>
              );
            }
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-extrabold text-emerald-700">
                      {item.kind === 'redewendung' ? 'Redewendung' : 'Redemittel'} · Niveau {level}
                      {!hasFullAccess && ' · Gratis testen'}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#162647] leading-snug">
                      {item.expressionDe}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGerman(`${item.expressionDe}. ${item.exampleDe}`)}
                    aria-label={`${item.expressionDe} anhören`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#162647] hover:bg-[#162647] hover:text-white transition-colors cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-semibold text-slate-700">{item.meaningDe}</p>
                  <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309]">
                    {item.meaningAr}
                  </p>
                  {item.darijaMeaning && (
                    <p dir="rtl" className="text-xs font-semibold text-slate-500">
                      الدارجة: {item.darijaMeaning}
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/75 p-3 space-y-1">
                  <p className="text-xs font-semibold text-[#162647] leading-relaxed">
                    „{item.exampleDe}“
                  </p>
                  <p dir="rtl" className="text-xs text-slate-600 leading-relaxed">
                    {item.exampleAr}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* SUBVIEW 4: ÜBUNGEN */}
      {activeCategory === 'uebungen' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/85 bg-white px-5 py-4">
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              Gemischte Übungen für Niveau {level} – oder starte den schnellen 5-Aufgaben-Kurztest.
            </p>
            <button
              type="button"
              data-testid="learn-open-quicktest-btn"
              onClick={() => {
                if (!hasFullAccess) {
                  onUnlockArea?.(`Kurztest ${level}`);
                  return;
                }
                onOpenQuickTest();
              }}
              className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#162647] hover:bg-[#1E335C] px-4 text-xs font-extrabold text-white transition-colors cursor-pointer"
            >
              {hasFullAccess ? (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              )}
              <span>5-Fragen Kurztest ({level})</span>
            </button>
          </div>
          {renderExerciseGrid(mixedCards)}
        </div>
      )}
    </section>
  );
}
