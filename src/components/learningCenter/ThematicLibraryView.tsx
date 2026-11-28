import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookPlus,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Lock,
  MessageSquare,
  PenTool,
  Search,
  Sparkles,
  Square,
  Star,
  Users,
  Volume2,
} from 'lucide-react';
import type {
  BilingualDisplayMode,
  CustomVocabList,
  InlinePracticeItem,
  LearningCenterCmsTopic,
  LearningCenterLevel,
  ThematicTopicSeed,
  ThematicVocabItem,
} from '../../types/learningCenter';
import {
  addCustomVocabList,
  addWordToCustomList,
  buildThematicPackage,
  checkClozeAnswer,
  getAllThematicSeeds,
  getThematicCategoriesByLevel,
  getThematicSeedsByLevel,
} from '../../utils/thematicPackageBuilder';
import {
  FREE_PREVIEW_BADGE,
  isPreviewItemByIdUnlocked,
} from '../../utils/quickNameAuthLogic';
import { getNextLessonInfo } from '../../utils/learningPathLogic';
import { BidiArabicText } from './BidiArabicText';
import { speakGermanText, stopGermanSpeech } from './LearningCenterSpeech';
import { TopicAiAssistantPanel } from './TopicAiAssistantPanel';

type TopicPhaseId =
  | 'overview-vocab'
  | 'grammar-reading'
  | 'listening-writing'
  | 'speaking-roleplay'
  | 'exercises'
  | 'final-solutions-ai';

interface ThematicLibraryViewProps {
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  completedTopicIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  customVocabLists: CustomVocabList[];
  cmsTopics: LearningCenterCmsTopic[];
  isSignedIn: boolean;
  isGuestPreview?: boolean;
  initialTopicId?: string | null;
  onSelectLevel: (level: LearningCenterLevel) => void;
  onToggleCompleted: (topicId: string) => void;
  onToggleFavorite: (topicId: string) => void;
  onSaveNote: (topicId: string, note: string) => void;
  onUpdateCustomVocabLists: (lists: CustomVocabList[]) => void;
  onOpenLogin?: () => void;
  onRequireAuth?: (prompt?: string) => void;
  onAdvanceToStep2?: () => void;
}

const PHASES: { id: TopicPhaseId; labelDe: string; partsLabel: string; icon: typeof BookOpen }[] = [
  { id: 'overview-vocab', labelDe: 'Überblick & Wortschatz', partsLabel: '1–3', icon: BookOpen },
  { id: 'grammar-reading', labelDe: 'Grammatik & Lesen', partsLabel: '4–5', icon: FileText },
  { id: 'listening-writing', labelDe: 'Hören & Schreiben', partsLabel: '6–7', icon: Headphones },
  { id: 'speaking-roleplay', labelDe: 'Sprechen & Rollenspiel', partsLabel: '8–9', icon: Users },
  { id: 'exercises', labelDe: 'Interaktive Übungen', partsLabel: '10–13', icon: ClipboardCheck },
  { id: 'final-solutions-ai', labelDe: 'Abschlusstest & KI', partsLabel: '14–15', icon: Sparkles },
];

function InlineMcBlock({
  items,
  answers,
  onPick,
  showDe,
  showAr,
}: {
  items: InlinePracticeItem[];
  answers: Record<string, string>;
  onPick: (id: string, option: string) => void;
  showDe: boolean;
  showAr: boolean;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const picked = answers[item.id];
        const correct = picked === item.correctAnswer;
        return (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            {showDe && (
              <p className="text-sm font-semibold text-slate-900">
                {idx + 1}. {item.promptDe}
              </p>
            )}
            {showAr && item.promptAr && (
              <p className="mt-1 text-xs text-slate-600" dir="rtl" lang="ar">
                {item.promptAr}
              </p>
            )}
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {item.options.map((opt) => {
                const selected = picked === opt;
                const highlightCorrect = Boolean(picked) && opt === item.correctAnswer;
                const highlightWrong = selected && !correct;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onPick(item.id, opt)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      highlightCorrect
                        ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                        : highlightWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700">
                <p className={correct ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
                  {correct ? 'Richtig gelöst!' : `Richtige Antwort: ${item.correctAnswer}`}
                </p>
                {showDe && <p className="mt-1">{item.explanationDe}</p>}
                {showAr && item.explanationAr && (
                  <p className="mt-1 text-slate-600" dir="rtl" lang="ar">
                    {item.explanationAr}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ThematicLibraryView({
  level,
  displayMode,
  completedTopicIds,
  favoriteIds,
  notesByTopicId,
  customVocabLists,
  cmsTopics,
  isSignedIn,
  isGuestPreview = false,
  initialTopicId = null,
  onSelectLevel,
  onToggleCompleted,
  onToggleFavorite,
  onSaveNote,
  onUpdateCustomVocabLists,
  onOpenLogin,
  onRequireAuth,
  onAdvanceToStep2,
}: ThematicLibraryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALLE');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'alle' | 'leicht' | 'mittel' | 'anspruchsvoll'>('alle');
  const [statusFilter, setStatusFilter] = useState<'alle' | 'offen' | 'erledigt' | 'favoriten'>('alle');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(initialTopicId);
  const [activePhase, setActivePhase] = useState<TopicPhaseId>('overview-vocab');

  // Interactive per-topic state
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>({});
  const [clozeInputs, setClozeInputs] = useState<Record<string, string>>({});
  const [clozeChecked, setClozeChecked] = useState<Record<string, boolean>>({});
  const [selectedLeftMatch, setSelectedLeftMatch] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [matchWrongNotice, setMatchWrongNotice] = useState(false);
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [finalAnswers, setFinalAnswers] = useState<Record<string, string>>({});
  const [finalSubmitted, setFinalSubmitted] = useState(false);

  // Audio, writing, notes & vocab saving
  const [audioRate, setAudioRate] = useState<number>(0.95);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [writingDraft, setWritingDraft] = useState('');
  const [showWritingModel, setShowWritingModel] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [savedVocabToast, setSavedVocabToast] = useState<string | null>(null);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  useEffect(() => {
    if (initialTopicId) {
      setActiveTopicId(initialTopicId);
    }
  }, [initialTopicId]);

  useEffect(() => {
    setSelectedCategory('ALLE');
  }, [level]);

  useEffect(() => {
    return () => stopGermanSpeech();
  }, [activeTopicId]);

  const allSeeds = useMemo(() => getAllThematicSeeds(cmsTopics), [cmsTopics]);
  const a1Seeds = useMemo(() => getThematicSeedsByLevel('A1', cmsTopics), [cmsTopics]);
  const freePreviewTopicId = a1Seeds[0]?.id ?? null;
  const levelSeeds = useMemo(() => getThematicSeedsByLevel(level, cmsTopics), [level, cmsTopics]);
  const categories = useMemo(
    () => getThematicCategoriesByLevel(level, cmsTopics),
    [level, cmsTopics]
  );

  const activeSeed: ThematicTopicSeed | null = useMemo(
    () => (activeTopicId ? allSeeds.find((s) => s.id === activeTopicId) ?? null : null),
    [activeTopicId, allSeeds]
  );

  const activePackage = useMemo(
    () => (activeSeed ? buildThematicPackage(activeSeed) : null),
    [activeSeed]
  );

  const lessonTopRef = useRef<HTMLDivElement | null>(null);
  const pendingScrollRef = useRef<boolean>(false);

  const handleOpenTopic = (topicId: string) => {
    if (!isPreviewItemByIdUnlocked(topicId, freePreviewTopicId, !isGuestPreview)) {
      (onRequireAuth ?? onOpenLogin)?.(
        'لفتح جميع الدروس والمستويات (A1–C2)، أدخل اسمك فقط / Für alle weiteren Lektionen & Niveaus gib einfach deinen Namen ein.'
      );
      return;
    }
    pendingScrollRef.current = true;
    setActiveTopicId(topicId);
  };

  useEffect(() => {
    if (!activeSeed) return;
    setActivePhase('overview-vocab');
    setMcAnswers({});
    setClozeInputs({});
    setClozeChecked({});
    setSelectedLeftMatch(null);
    setMatchedPairIds([]);
    setMatchWrongNotice(false);
    setTfAnswers({});
    setFinalAnswers({});
    setFinalSubmitted(false);
    setShowTranscript(false);
    setWritingDraft('');
    setShowWritingModel(false);
    setNoteDraft(notesByTopicId[activeSeed.id] ?? '');
    setSavedVocabToast(null);

    if (pendingScrollRef.current) {
      pendingScrollRef.current = false;
      window.requestAnimationFrame(() => {
        lessonTopRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  }, [activeSeed?.id]);

  const filteredSeeds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return levelSeeds.filter((seed) => {
      if (selectedCategory !== 'ALLE' && seed.categoryDe !== selectedCategory) return false;
      if (difficultyFilter !== 'alle' && seed.difficulty !== difficultyFilter) return false;
      if (statusFilter === 'erledigt' && !completedTopicIds.includes(seed.id)) return false;
      if (statusFilter === 'offen' && completedTopicIds.includes(seed.id)) return false;
      if (statusFilter === 'favoriten' && !favoriteIds.includes(seed.id)) return false;
      if (!q) return true;
      return (
        seed.titleDe.toLowerCase().includes(q) ||
        seed.titleAr.toLowerCase().includes(q) ||
        seed.categoryDe.toLowerCase().includes(q) ||
        seed.summaryDe.toLowerCase().includes(q) ||
        seed.grammarFocusDe.toLowerCase().includes(q)
      );
    });
  }, [levelSeeds, selectedCategory, difficultyFilter, statusFilter, searchQuery, completedTopicIds, favoriteIds]);

  const completedInLevelCount = useMemo(
    () => levelSeeds.filter((s) => completedTopicIds.includes(s.id)).length,
    [levelSeeds, completedTopicIds]
  );

  const shuffledRightPairs = useMemo(() => {
    if (!activePackage) return [];
    const pairs = [...activePackage.matchingPairs];
    return pairs.reverse();
  }, [activePackage]);

  const handleSaveWordToPersonalList = (item: ThematicVocabItem) => {
    let targetLists = customVocabLists;
    if (targetLists.length === 0) {
      targetLists = addCustomVocabList([], `Mein Wortschatz ${level}`, level);
    }
    const targetListId = targetLists[0].id;
    const updated = addWordToCustomList(targetLists, targetListId, {
      article: item.article ?? '',
      word: item.word,
      arTranslation: item.ar,
      exampleDe: item.exampleDe,
      level,
    });
    onUpdateCustomVocabLists(updated);
    const label = item.article ? `${item.article} ${item.word}` : item.word;
    setSavedVocabToast(`„${label}“ in „${updated[0].name}“ gespeichert.`);
    window.setTimeout(() => setSavedVocabToast(null), 2600);
  };

  const handleSpeakAudio = (text: string) => {
    if (isSpeaking) {
      stopGermanSpeech();
      setIsSpeaking(false);
      return;
    }
    speakGermanText(text, {
      rate: audioRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  /* ============================== TOPIC PACKAGE DETAIL VIEW (15 PARTS) ============================== */
  if (activePackage) {
    const isCompleted = completedTopicIds.includes(activePackage.id);
    const isFavorite = favoriteIds.includes(activePackage.id);
    const finalCorrectCount = activePackage.finalTest.filter(
      (q) => finalAnswers[q.id] === q.correctAnswer
    ).length;
    const finalPercent = Math.round((finalCorrectCount / activePackage.finalTest.length) * 100);
    const wordCount = writingDraft.trim() ? writingDraft.trim().split(/\s+/).length : 0;

    const nextInfo = getNextLessonInfo(
      levelSeeds.map((s) => s.id),
      activePackage.id
    );
    const nextSeed = nextInfo.nextId
      ? levelSeeds.find((s) => s.id === nextInfo.nextId) ?? null
      : null;
    const isNextLockedForGuest =
      Boolean(nextSeed) &&
      isGuestPreview &&
      !isPreviewItemByIdUnlocked(nextSeed!.id, freePreviewTopicId, !isGuestPreview);

    return (
      <div
        ref={lessonTopRef}
        data-testid="thematic-lesson-content"
        className="space-y-5 scroll-mt-36"
      >
        {/* Top Action & Title Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                stopGermanSpeech();
                setActiveTopicId(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Zur Themenbibliothek {activePackage.level}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(activePackage.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  isFavorite
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Star className={`h-4 w-4 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
                {isFavorite ? 'Favorit' : 'Merken'}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompleted(activePackage.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Abgeschlossen' : 'Als erledigt markieren'}
              </button>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-red-700">
              Niveau {activePackage.level} · {activePackage.categoryDe} · 15-teiliges Komplettpaket
              {activePackage.isCustomCms ? ' · Prof. Khalid Spezial' : ''}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {activePackage.titleDe}
            </h2>
            {showAr && (
              <p className="mt-1 text-base font-medium text-slate-600" dir="rtl" lang="ar">
                <BidiArabicText text={`${activePackage.titleAr} — ${activePackage.categoryAr}`} />
              </p>
            )}
          </div>

          {/* 6-Phase Jump Navigation covering all 15 required sections */}
          <nav
            aria-label="Abschnitte des Themenpakets"
            className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
          >
            {PHASES.map((phase) => {
              const Icon = phase.icon;
              const active = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhase(phase.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" />
                    {phase.labelDe}
                  </span>
                  <span className={active ? 'text-slate-300' : 'text-slate-400'}>
                    {phase.partsLabel}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {savedVocabToast && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
            {savedVocabToast}
          </div>
        )}

        {/* ==================== PHASE 1: PARTS 1, 2, 3 ==================== */}
        {activePhase === 'overview-vocab' && (
          <div className="space-y-5">
            {/* 1. Themenbeschreibung und Lernziele */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                1 · Themenbeschreibung & Lernziele
              </p>
              {showDe && (
                <p className="mt-2 text-sm leading-relaxed text-slate-800">
                  {activePackage.descriptionDe}
                </p>
              )}
              {showAr && (
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600" dir="rtl" lang="ar">
                  {activePackage.descriptionAr}
                </p>
              )}
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {showDe && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Lernziele (Deutsch)
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activePackage.goalsDe.map((g, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {showAr && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4" dir="rtl" lang="ar">
                    <h3 className="text-xs font-bold text-slate-700">أهداف التعلّم</h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activePackage.goalsAr.map((g, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* 2. Wortschatz DE + AR */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    2 · Wichtiger Wortschatz (Deutsch & Arabisch)
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">
                    Kernvokabeln mit Artikel, Plural, Audio & Speichern
                  </h3>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {activePackage.vocab.map((item, idx) => {
                  const full = item.article ? `${item.article} ${item.word}` : item.word;
                  return (
                    <div
                      key={`${item.word}-${idx}`}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-base font-bold text-slate-900">{full}</p>
                            {item.plural && (
                              <p className="text-xs text-slate-500">Plural: {item.plural}</p>
                            )}
                          </div>
                          {showAr && (
                            <p className="text-sm font-semibold text-red-700" dir="rtl" lang="ar">
                              {item.ar}
                            </p>
                          )}
                        </div>
                        {showDe && (
                          <p className="mt-2 text-xs leading-relaxed text-slate-700">
                            {item.exampleDe}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
                        <button
                          type="button"
                          onClick={() => speakGermanText(`${full}. ${item.exampleDe}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          Anhören
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveWordToPersonalList(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <BookPlus className="h-3.5 w-3.5" />
                          In eigene Liste
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Beispielsätze und Redemittel */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                3 · Beispielsätze & Redemittel
              </p>
              <div className="mt-3 divide-y divide-slate-100">
                {activePackage.redemittel.map((rm, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-3 py-3">
                    <div className="space-y-1">
                      {showDe && <p className="text-sm font-semibold text-slate-900">{rm.de}</p>}
                      {showAr && (
                        <p className="text-sm text-slate-600" dir="rtl" lang="ar">
                          {rm.ar}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Redemittel ${idx + 1} vorlesen`}
                      onClick={() => speakGermanText(rm.de)}
                      className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== PHASE 2: PARTS 4 & 5 ==================== */}
        {activePhase === 'grammar-reading' && (
          <div className="space-y-5">
            {/* 4. Grammatik passend zum Niveau */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                4 · Grammatik passend zum Niveau ({activePackage.level})
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {activePackage.grammar.titleDe}
              </h3>
              {showAr && (
                <p className="mt-0.5 text-sm font-medium text-slate-600" dir="rtl" lang="ar">
                  {activePackage.grammar.titleAr}
                </p>
              )}
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 font-mono text-sm font-semibold text-amber-300">
                {activePackage.grammar.pattern}
              </div>
              {showDe && (
                <p className="mt-3 text-sm leading-relaxed text-slate-800">
                  {activePackage.grammar.ruleDe}
                </p>
              )}
              {showAr && (
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600" dir="rtl" lang="ar">
                  {activePackage.grammar.ruleAr}
                </p>
              )}
            </section>

            {/* 5. Lesetext mit Verständnisfragen */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    5 · Lesetext mit Verständnisfragen
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                    {activePackage.reading.titleDe}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeakAudio(activePackage.reading.textDe)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {isSpeaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  {isSpeaking ? 'Stoppen' : 'Lesetext anhören'}
                </button>
              </div>
              {showDe && (
                <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">
                  {activePackage.reading.textDe}
                </p>
              )}
              {showAr && (
                <p
                  className="mt-3 rounded-xl border border-slate-200 bg-amber-50/50 p-4 text-sm leading-7 text-slate-700"
                  dir="rtl"
                  lang="ar"
                >
                  {activePackage.reading.textAr}
                </p>
              )}
              <div className="mt-5">
                <h4 className="mb-3 text-sm font-bold text-slate-900">Verständnisfragen zum Lesetext</h4>
                <InlineMcBlock
                  items={activePackage.reading.questions}
                  answers={mcAnswers}
                  onPick={(id, opt) => setMcAnswers((prev) => ({ ...prev, [id]: opt }))}
                  showDe={showDe}
                  showAr={showAr}
                />
              </div>
            </section>
          </div>
        )}

        {/* ==================== PHASE 3: PARTS 6 & 7 ==================== */}
        {activePhase === 'listening-writing' && (
          <div className="space-y-5">
            {/* 6. Hörverstehen mit Audio und Aufgaben */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                6 · Hörverstehen mit Audio & Aufgaben
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {activePackage.listening.titleDe}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <button
                  type="button"
                  onClick={() => handleSpeakAudio(activePackage.listening.scriptDe)}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  {isSpeaking ? <Square className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
                  {isSpeaking ? 'Audio stoppen' : 'Hörtext abspielen'}
                </button>
                <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
                  {[
                    { rate: 0.75, label: '0.75x Langsam' },
                    { rate: 0.95, label: '1.0x Normal' },
                    { rate: 1.1, label: '1.1x Schnell' },
                  ].map((spd) => (
                    <button
                      key={spd.rate}
                      type="button"
                      onClick={() => setAudioRate(spd.rate)}
                      className={`rounded-lg px-2.5 py-1 transition ${
                        audioRate === spd.rate
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {spd.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {showTranscript ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showTranscript ? 'Transkript ausblenden' : 'Transkript anzeigen'}
                </button>
              </div>

              {activePackage.listening.audioUrl && (
                <div className="mt-3">
                  <audio controls src={activePackage.listening.audioUrl} className="w-full" />
                </div>
              )}

              {showTranscript && (
                <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  {showDe && (
                    <p className="whitespace-pre-line leading-relaxed text-slate-800">
                      {activePackage.listening.scriptDe}
                    </p>
                  )}
                  {showAr && (
                    <p
                      className="whitespace-pre-line border-t border-slate-200 pt-2 leading-relaxed text-slate-600"
                      dir="rtl"
                      lang="ar"
                    >
                      {activePackage.listening.scriptAr}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5">
                <h4 className="mb-3 text-sm font-bold text-slate-900">Hörverstehen-Aufgaben</h4>
                <InlineMcBlock
                  items={activePackage.listening.questions}
                  answers={mcAnswers}
                  onPick={(id, opt) => setMcAnswers((prev) => ({ ...prev, [id]: opt }))}
                  showDe={showDe}
                  showAr={showAr}
                />
              </div>
            </section>

            {/* 7. Schreibaufgabe mit Musterlösung */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                7 · Schreibaufgabe mit Checkliste & Musterlösung
              </p>
              {showDe && (
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {activePackage.writing.promptDe}
                </p>
              )}
              {showAr && (
                <p className="mt-1 text-sm text-slate-600" dir="rtl" lang="ar">
                  {activePackage.writing.promptAr}
                </p>
              )}

              <ul className="mt-3 grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 sm:grid-cols-2">
                {activePackage.writing.checklistDe.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <PenTool className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                  <label htmlFor="thematic-writing-box" className="font-semibold text-slate-700">
                    Dein eigener Text:
                  </label>
                  <span className="tabular-nums">{wordCount} Wörter</span>
                </div>
                <textarea
                  id="thematic-writing-box"
                  rows={5}
                  value={writingDraft}
                  onChange={(e) => setWritingDraft(e.target.value)}
                  placeholder="Schreibe hier deine Lösung zur Aufgabe..."
                  className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowWritingModel((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {showWritingModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showWritingModel ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhase('final-solutions-ai')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Sparkles className="h-4 w-4" />
                  Text im KI-Assistenten korrigieren
                </button>
              </div>

              {showWritingModel && (
                <div className="mt-4 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    Musterlösung ({activePackage.level})
                  </p>
                  {showDe && (
                    <p className="whitespace-pre-line leading-relaxed text-slate-900">
                      {activePackage.writing.modelSolutionDe}
                    </p>
                  )}
                  {showAr && (
                    <p
                      className="whitespace-pre-line border-t border-emerald-200 pt-2.5 leading-relaxed text-slate-700"
                      dir="rtl"
                      lang="ar"
                    >
                      {activePackage.writing.modelSolutionAr}
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================== PHASE 4: PARTS 8 & 9 ==================== */}
        {activePhase === 'speaking-roleplay' && (
          <div className="space-y-5">
            {/* 8. Sprechübungen und Dialoge */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                8 · Sprechübungen & Musterdialog
              </p>
              <div className="mt-3 space-y-2.5">
                {activePackage.speaking.dialogue.map((turn, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wide text-red-700">
                        {turn.speaker}
                      </p>
                      {showDe && <p className="text-sm text-slate-900">{turn.de}</p>}
                      {showAr && (
                        <p className="text-xs text-slate-600" dir="rtl" lang="ar">
                          {turn.ar}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Dialogzeile von ${turn.speaker} anhören`}
                      onClick={() => speakGermanText(turn.de)}
                      className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-bold text-slate-900">Sprechimpulse zum freien Üben</h4>
                <div className="mt-2.5 space-y-2">
                  {activePackage.speaking.speakingPromptsDe.map((prompt, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm">
                      {showDe && <p className="font-medium text-slate-900">{idx + 1}. {prompt}</p>}
                      {showAr && activePackage.speaking.speakingPromptsAr[idx] && (
                        <p className="mt-1 text-xs text-slate-600" dir="rtl" lang="ar">
                          {activePackage.speaking.speakingPromptsAr[idx]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 9. Rollenspiele für Partnerarbeit */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                9 · Rollenspiel für Partnerarbeit & Unterricht
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {activePackage.roleplay.titleDe}
              </h3>
              {showDe && <p className="mt-1 text-sm text-slate-700">{activePackage.roleplay.contextDe}</p>}
              {showAr && (
                <p className="mt-1 text-sm text-slate-600" dir="rtl" lang="ar">
                  {activePackage.roleplay.contextAr}
                </p>
              )}

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-red-700">Rolle A</p>
                  {showDe && <p className="mt-1 text-sm text-slate-800">{activePackage.roleplay.roleADe}</p>}
                  {showAr && (
                    <p className="mt-1.5 text-xs text-slate-600" dir="rtl" lang="ar">
                      {activePackage.roleplay.roleAAr}
                    </p>
                  )}
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-700">Rolle B</p>
                  {showDe && <p className="mt-1 text-sm text-slate-800">{activePackage.roleplay.roleBDe}</p>}
                  {showAr && (
                    <p className="mt-1.5 text-xs text-slate-600" dir="rtl" lang="ar">
                      {activePackage.roleplay.roleBAr}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold uppercase text-slate-600">Gesprächsleitfaden</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-800">
                  {activePackage.roleplay.guidingPointsDe.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ol>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActivePhase('final-solutions-ai')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Rollenspiel live mit KI-Partner üben
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== PHASE 5: PARTS 10, 11, 12, 13 ==================== */}
        {activePhase === 'exercises' && (
          <div className="space-y-5">
            {/* 10. Multiple-Choice-Übungen */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                10 · Multiple-Choice-Übungen
              </p>
              <div className="mt-3">
                <InlineMcBlock
                  items={activePackage.multipleChoice}
                  answers={mcAnswers}
                  onPick={(id, opt) => setMcAnswers((prev) => ({ ...prev, [id]: opt }))}
                  showDe={showDe}
                  showAr={showAr}
                />
              </div>
            </section>

            {/* 11. Lückentexte */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                11 · Lückentexte (Wortschatz aktiv einsetzen)
              </p>
              <div className="mt-3 space-y-3">
                {activePackage.clozeExercises.map((item, idx) => {
                  const val = clozeInputs[item.id] ?? '';
                  const isChecked = Boolean(clozeChecked[item.id]);
                  const ok = isChecked && checkClozeAnswer(val, item);
                  return (
                    <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm leading-relaxed text-slate-900">
                        <span className="font-bold">{idx + 1}. </span>
                        {item.sentenceBefore}
                        <input
                          type="text"
                          aria-label={`Lücke ${idx + 1}`}
                          value={val}
                          onChange={(e) => {
                            setClozeInputs((p) => ({ ...p, [item.id]: e.target.value }));
                            setClozeChecked((p) => ({ ...p, [item.id]: false }));
                          }}
                          placeholder="Wort eingeben..."
                          className="mx-1.5 inline-block w-48 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-semibold text-slate-900 focus:border-slate-900 focus:outline-none"
                        />
                        {item.sentenceAfter}
                      </p>
                      {showAr && (
                        <p className="mt-1.5 text-xs text-slate-600" dir="rtl" lang="ar">
                          {item.hintAr}
                        </p>
                      )}
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setClozeChecked((p) => ({ ...p, [item.id]: true }))}
                          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          Prüfen
                        </button>
                        {isChecked && (
                          <span
                            className={`text-xs font-semibold ${
                              ok ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {ok ? `Richtig! (${item.answer})` : `Lösung: ${item.answer}`}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 12. Zuordnungsübungen */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    12 · Zuordnungsübung (Deutsch ↔ Arabisch)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Wähle zuerst links ein deutsches Wort und klicke dann rechts auf die passende arabische Übersetzung.
                  </p>
                </div>
                <span className="text-xs font-bold tabular-nums text-emerald-700">
                  {matchedPairIds.length} / {activePackage.matchingPairs.length} zugeordnet
                </span>
              </div>

              {matchWrongNotice && (
                <p className="mt-2 text-xs font-semibold text-rose-700">
                  Dieses Paar passt noch nicht — versuche eine andere Übersetzung!
                </p>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  {activePackage.matchingPairs.map((pair) => {
                    const matched = matchedPairIds.includes(pair.id);
                    const selected = selectedLeftMatch === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={matched}
                        onClick={() => {
                          setSelectedLeftMatch(pair.id);
                          setMatchWrongNotice(false);
                        }}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                          matched
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : selected
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-400'
                        }`}
                      >
                        {pair.left}
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2">
                  {shuffledRightPairs.map((pair) => {
                    const matched = matchedPairIds.includes(pair.id);
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={matched || !selectedLeftMatch}
                        dir="rtl"
                        lang="ar"
                        onClick={() => {
                          if (!selectedLeftMatch) return;
                          if (selectedLeftMatch === pair.id) {
                            setMatchedPairIds((prev) => [...prev, pair.id]);
                            setSelectedLeftMatch(null);
                            setMatchWrongNotice(false);
                          } else {
                            setMatchWrongNotice(true);
                          }
                        }}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-right text-sm font-semibold transition ${
                          matched
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 disabled:opacity-60'
                        }`}
                      >
                        {pair.right}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 13. Richtig-oder-falsch-Aufgaben */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                13 · Richtig-oder-Falsch-Aufgaben
              </p>
              <div className="mt-3 space-y-3">
                {activePackage.trueFalseExercises.map((tf, idx) => {
                  const chosen = tfAnswers[tf.id];
                  const answered = typeof chosen === 'boolean';
                  const isCorrect = answered && chosen === tf.isTrue;
                  return (
                    <div key={tf.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      {showDe && (
                        <p className="text-sm font-semibold text-slate-900">
                          {idx + 1}. {tf.statementDe}
                        </p>
                      )}
                      {showAr && (
                        <p className="mt-1 text-xs text-slate-600" dir="rtl" lang="ar">
                          {tf.statementAr}
                        </p>
                      )}
                      <div className="mt-3 flex gap-2">
                        {[
                          { val: true, label: 'Richtig (صحيح)' },
                          { val: false, label: 'Falsch (خطأ)' },
                        ].map((btn) => (
                          <button
                            key={String(btn.val)}
                            type="button"
                            onClick={() => setTfAnswers((prev) => ({ ...prev, [tf.id]: btn.val }))}
                            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                              chosen === btn.val
                                ? isCorrect
                                  ? 'border-emerald-500 bg-emerald-600 text-white'
                                  : 'border-rose-500 bg-rose-600 text-white'
                                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                      {answered && (
                        <div className="mt-2.5 rounded-lg bg-white p-2.5 text-xs text-slate-700">
                          {showDe && <p>{tf.explanationDe}</p>}
                          {showAr && (
                            <p className="mt-1 text-slate-600" dir="rtl" lang="ar">
                              {tf.explanationAr}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== PHASE 6: PARTS 14, 15 + NOTES + AI ASSISTANT ==================== */}
        {activePhase === 'final-solutions-ai' && (
          <div className="space-y-5">
            {/* 14. Abschlusstest */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    14 · Abschlusstest ({activePackage.level})
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                    Teste dein Wissen zu „{activePackage.titleDe}“
                  </h3>
                </div>
                {finalSubmitted && (
                  <p className="text-sm font-bold tabular-nums text-emerald-700">
                    Ergebnis: {finalCorrectCount} / {activePackage.finalTest.length} ({finalPercent}%)
                  </p>
                )}
              </div>

              <div className="mt-4">
                <InlineMcBlock
                  items={activePackage.finalTest}
                  answers={finalAnswers}
                  onPick={(id, opt) => setFinalAnswers((prev) => ({ ...prev, [id]: opt }))}
                  showDe={showDe}
                  showAr={showAr}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setFinalSubmitted(true);
                    if (finalPercent >= 60 && !isCompleted) {
                      onToggleCompleted(activePackage.id);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Abschlusstest auswerten
                </button>
                {finalSubmitted && (
                  <p className="text-xs text-slate-600">
                    {finalPercent >= 60
                      ? 'Stark gemacht! Das Thema wurde automatisch als abgeschlossen markiert.'
                      : 'Wiederhole kurz den Wortschatz und die Erklärungen unten, dann klappt es sicher!'}
                  </p>
                )}
              </div>
            </section>

            {/* 15. Lösungen mit ausführlichen Erklärungen */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                15 · Vollständiger Lösungsschlüssel mit ausführlichen Erklärungen (DE & AR)
              </p>
              <div className="mt-3 space-y-2.5">
                {[...activePackage.multipleChoice, ...activePackage.finalTest].map((item, idx) => (
                  <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <p className="font-bold text-slate-900">
                      Aufgabe {idx + 1}: {item.correctAnswer}
                    </p>
                    {showDe && <p className="mt-1 text-slate-700">{item.explanationDe}</p>}
                    {showAr && item.explanationAr && (
                      <p className="mt-1 text-slate-600" dir="rtl" lang="ar">
                        {item.explanationAr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Personal Notes */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <label htmlFor="thematic-note-input" className="block text-sm font-bold text-slate-900">
                Persönliche Lernnotizen zu „{activePackage.titleDe}“
              </label>
              <textarea
                id="thematic-note-input"
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Notiere dir eigene Beispielsätze, Fragen für Prof. Khalid oder wichtige Wörter..."
                className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => onSaveNote(activePackage.id, noteDraft)}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Notiz speichern
                </button>
              </div>
            </section>

            {/* Embedded KI-Lernassistent (Section 11) */}
            <TopicAiAssistantPanel
              level={activePackage.level}
              topicTitleDe={activePackage.titleDe}
              topicTitleAr={activePackage.titleAr}
              grammarFocusDe={activePackage.grammar.titleDe}
              displayMode={displayMode}
              isSignedIn={isSignedIn}
              initialDraftText={writingDraft}
              onOpenLogin={onOpenLogin}
            />
          </div>
        )}

        {/* Prominent Bottom Lesson Navigation: Mark Completed + Next Lesson */}
        <section
          aria-label="Lektionsnavigation"
          data-testid="thematic-lesson-bottom-nav"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-semibold">
              Lektion {nextInfo.currentIndex >= 0 ? nextInfo.currentIndex + 1 : 1} von {nextInfo.total} · Niveau {activePackage.level}
            </span>
            <span dir="rtl" lang="ar" className="font-semibold text-slate-600">
              الدرس {nextInfo.currentIndex >= 0 ? nextInfo.currentIndex + 1 : 1} من {nextInfo.total}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              data-testid="thematic-mark-completed-btn"
              onClick={() => onToggleCompleted(activePackage.id)}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-sm font-bold transition cursor-pointer ${
                isCompleted
                  ? 'border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                  : 'border-slate-300 bg-slate-50 text-slate-900 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-950'
              }`}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex flex-col items-center sm:items-start leading-tight">
                <span>
                  {isCompleted ? '✓ Erledigt' : '✓ Als erledigt markieren'}
                </span>
                <span
                  dir="rtl"
                  lang="ar"
                  className={`text-xs font-semibold ${
                    isCompleted ? 'text-emerald-100' : 'text-slate-600'
                  }`}
                >
                  تم إكمال الدرس
                </span>
              </span>
            </button>

            {nextSeed ? (
              <button
                type="button"
                data-testid="thematic-next-lesson-btn"
                onClick={() => handleOpenTopic(nextSeed.id)}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-[#0B1426] px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#C81E1E] transition cursor-pointer"
              >
                <span className="flex flex-col items-center sm:items-start leading-tight min-w-0">
                  <span className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    {isNextLockedForGuest && (
                      <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    )}
                    <span>Nächste Lektion →</span>
                    <span aria-hidden="true" className="text-slate-400">·</span>
                    <span dir="rtl" lang="ar" className="text-xs font-semibold text-[#FBBF24]">
                      الدرس التالي
                    </span>
                  </span>
                  <span className="mt-0.5 max-w-full truncate text-[11px] font-medium text-slate-300">
                    {nextSeed.titleDe}
                  </span>
                </span>
              </button>
            ) : (
              <button
                type="button"
                data-testid="thematic-next-lesson-btn"
                onClick={() => {
                  if (onAdvanceToStep2) {
                    onAdvanceToStep2();
                  } else {
                    setActiveTopicId(null);
                  }
                }}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-[#C81E1E] px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#A61717] transition cursor-pointer"
              >
                <span className="flex flex-col items-center sm:items-start leading-tight">
                  <span>Weiter: Wortschatz &amp; Verben →</span>
                  <span dir="rtl" lang="ar" className="text-xs font-semibold text-amber-200">
                    التالي: المفردات والأفعال
                  </span>
                </span>
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  /* ============================== LEVEL THEMATIC BROWSER VIEW ============================== */
  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
              GoGermany Themenbibliothek A1–C2 · {allSeeds.length} Komplettpakete
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Niveau {level} · {levelSeeds.length} Themen in {categories.length} Themenfeldern
            </h2>
            {showAr && (
              <p className="mt-1 text-sm text-slate-600" dir="rtl" lang="ar">
                <BidiArabicText
                  text={`مكتبة المواضيع الشاملة لمستوى ${level}: كل موضوع يضم 15 قسماً تفاعلياً متكاملاً (مفردات، عبارات، قواعد، قراءة، استماع، كتابة، محادثة، لعب أدوار، تمارين واختبار ختامي ومساعد ذكي).`}
                />
              </p>
            )}
          </div>
          <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-right whitespace-nowrap">
            <p className="text-xs font-semibold text-slate-500">Fortschritt Niveau {level}</p>
            <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
              {completedInLevelCount} / {levelSeeds.length}
            </p>
          </div>
        </div>

        {/* Quick Level Switcher inside Thematic Library */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LearningCenterLevel[]).map((lvl) => {
            const count = getThematicSeedsByLevel(lvl, cmsTopics).length;
            const active = lvl === level;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => onSelectLevel(lvl)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold tabular-nums transition ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl} · {count} Themen
              </button>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-12">
          <div className="relative sm:col-span-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <label htmlFor="thematic-search" className="sr-only">
              Thema auf Deutsch oder Arabisch suchen
            </label>
            <input
              id="thematic-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`In ${levelSeeds.length} Themen (${level}) suchen (DE / AR / Grammatik)...`}
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>
          <select
            aria-label="Schwierigkeitsgrad filtern"
            value={difficultyFilter}
            onChange={(e) =>
              setDifficultyFilter(e.target.value as 'alle' | 'leicht' | 'mittel' | 'anspruchsvoll')
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 sm:col-span-3"
          >
            <option value="alle">Alle Schwierigkeitsgrade</option>
            <option value="leicht">Leicht</option>
            <option value="mittel">Mittel</option>
            <option value="anspruchsvoll">Anspruchsvoll</option>
          </select>
          <select
            aria-label="Lernstatus filtern"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'alle' | 'offen' | 'erledigt' | 'favoriten')
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 sm:col-span-3"
          >
            <option value="alle">Alle Themen</option>
            <option value="offen">Noch offen</option>
            <option value="erledigt">Abgeschlossen</option>
            <option value="favoriten">Favoriten</option>
          </select>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALLE')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'ALLE'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Alle Bereiche ({levelSeeds.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.categoryDe}
              type="button"
              onClick={() => setSelectedCategory(cat.categoryDe)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat.categoryDe
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.categoryDe} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Topic Grid */}
      {filteredSeeds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Keine Themen für diese Filterauswahl gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALLE');
              setSearchQuery('');
              setDifficultyFilter('alle');
              setStatusFilter('alle');
            }}
            className="mt-3 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredSeeds.map((seed) => {
            const done = completedTopicIds.includes(seed.id);
            const fav = favoriteIds.includes(seed.id);
            const isFreePreviewTopic = isGuestPreview && seed.id === freePreviewTopicId;
            const isLockedTopic =
              isGuestPreview &&
              !isPreviewItemByIdUnlocked(seed.id, freePreviewTopicId, !isGuestPreview);
            return (
              <article
                key={seed.id}
                data-testid={`thematic-topic-card-${seed.id}`}
                data-locked={isLockedTopic ? 'true' : 'false'}
                className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition ${
                  isFreePreviewTopic
                    ? 'border-emerald-400 bg-emerald-50/40 ring-1 ring-emerald-300'
                    : isLockedTopic
                      ? 'border-slate-200 bg-slate-50/75 hover:border-amber-400'
                      : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-xs font-semibold text-slate-500">
                        {seed.categoryDe} · {seed.level}
                        {seed.isCustomCms ? ' · Prof. Khalid' : ''}
                      </p>
                      {isFreePreviewTopic && (
                        <span
                          data-testid="lesson-free-preview-badge"
                          className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white"
                        >
                          {FREE_PREVIEW_BADGE.combined}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {isLockedTopic ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Login</span>
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            aria-label={`${seed.titleDe} als Favorit umschalten`}
                            onClick={() => onToggleFavorite(seed.id)}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-amber-500"
                          >
                            <Star className={`h-4 w-4 ${fav ? 'fill-amber-500 text-amber-500' : ''}`} />
                          </button>
                          {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                        </>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                    {seed.titleDe}
                  </h3>
                  {showAr && (
                    <p className="mt-0.5 text-sm font-medium text-red-700" dir="rtl" lang="ar">
                      <BidiArabicText text={seed.titleAr} />
                    </p>
                  )}
                  {showDe && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {seed.summaryDe}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                    15 Bausteine · {seed.vocab.length} Wörter
                  </span>
                  <button
                    type="button"
                    data-testid={`open-topic-btn-${seed.id}`}
                    onClick={() => handleOpenTopic(seed.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                      isFreePreviewTopic
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : isLockedTopic
                          ? 'bg-amber-100 text-amber-950 hover:bg-amber-200'
                          : 'bg-slate-900 text-white hover:bg-red-600'
                    }`}
                  >
                    {isLockedTopic && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>
                      {isFreePreviewTopic
                        ? 'Kostenlos testen'
                        : isLockedTopic
                          ? 'Mit Namen öffnen'
                          : 'Lernpaket öffnen'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
